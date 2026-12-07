"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { runAction } from "@/server/action-runner";
import { getServiceClient } from "@/server/supabase/client";
import { COUNCIL_ROLES, isStaffRole } from "@/shared/lib/authz/navigation";
import { log } from "@/shared/lib/logger";
import { fail, ok } from "@/shared/lib/result";

const membershipSchema = z.object({ role: z.enum(COUNCIL_ROLES), councilId: z.uuid() });
const schema = z.object({
  email: z.email().optional(),
  fullName: z.string().trim().min(2).max(120),
  memberships: z.array(membershipSchema).max(40),
});

export async function provisionCouncilAccess(_previous: unknown, form: FormData) {
  const result = await runAction(async ({ actor, services }) => {
    if (!actor.isSpecialDeleter) return fail("FORBIDDEN", "Somente Warley pode cadastrar usuários.");
    const selectedIds = form.getAll("access").map(String);
    const parsed = schema.safeParse({
      email: String(form.get("email") ?? "").trim().toLowerCase() || undefined,
      fullName: form.get("fullName"),
      memberships: selectedIds.map((councilId) => ({ councilId, role: form.get(`role:${councilId}`) })),
    });
    if (!parsed.success) return fail("VALIDATION", "Informe o nome e confira o e-mail e os órgãos marcados.");
    const { fullName, memberships } = parsed.data;
    if (new Set(memberships.map((item) => item.councilId)).size !== memberships.length) {
      return fail("VALIDATION", "Cada órgão pode ser marcado apenas uma vez.");
    }
    if (memberships.filter((item) => isStaffRole(item.role)).length > 0 && memberships.length > 1) {
      return fail("VALIDATION", "Diretor e colaboradores só podem ficar em um órgão. Para ver vários órgãos, use Gestor, Operador ou Consulta.");
    }

    if (memberships.length > 0) {
      const directory = await services.memberships.directory(actor);
      if (!directory.ok) return directory;
      for (const membership of memberships) {
        const council = directory.data.councils.find((entry) => entry.id === membership.councilId && entry.active);
        if (!council) return fail("NOT_FOUND", "Organização ativa não encontrada.");
        if (isStaffRole(membership.role) && council.organizationType !== "public_body") {
          return fail("VALIDATION", "Selecione um órgão público para este perfil.");
        }
        if (membership.role === "director" && directory.data.memberships.some((item) => item.councilId === council.id && item.role === "director")) {
          return fail("CONFLICT", "Este órgão já tem um diretor.");
        }
      }
    }

    const email = parsed.data.email ?? `usuario-${randomBytes(12).toString("hex")}@acesso.invalid`;
    const db = getServiceClient();
    const password = `${randomBytes(24).toString("base64url")}!aA1`;
    const created = await db.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName },
    });
    if (created.error) {
      const code = created.error.code;
      log("error", "identity.provision_failed", { code, status: created.error.status });
      if (code === "email_exists" || code === "user_already_exists") {
        return fail("CONFLICT", "Já existe uma conta com esse e-mail. Use Usuário existente para vinculá-la.");
      }
      if (code === "email_address_invalid" || code === "validation_failed") {
        return fail("VALIDATION", "O serviço de autenticação rejeitou os dados do cadastro. Confira o e-mail ou informe um endereço real.");
      }
      return fail("INTERNAL", "O serviço de autenticação não conseguiu criar a conta.");
    }

    if (memberships.length === 0) return ok({ email, password, councils: [] as string[] });

    const id = created.data.user.id;
    const linked: string[] = [];
    try {
      for (const membership of memberships) {
        const assigned = await services.memberships.assign(actor, { userId: id, ...membership });
        if (!assigned.ok) {
          await db.auth.admin.deleteUser(id);
          return assigned;
        }
        linked.push(membership.councilId);
      }
    } catch (error) {
      await db.auth.admin.deleteUser(id);
      throw error;
    }
    return ok({ email, password, councils: linked });
  }, "Acesso criado.");
  if (result.status === "success") {
    revalidatePath("/perfil");
    revalidatePath("/administracao/usuarios");
  }
  return result;
}
