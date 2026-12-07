import { beforeEach, expect, it, vi } from "vitest";
import type { ActionContext } from "@/server/action-runner";
import type { Result } from "@/shared/lib/result";
import { specialDeleter } from "@/shared/testing/fixtures";
import { provisionCouncilAccess } from "./provision-action";

const { createUser } = vi.hoisted(() => ({ createUser: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/server/supabase/client", () => ({ getServiceClient: () => ({ auth: { admin: { createUser } } }) }));
vi.mock("@/server/action-runner", () => ({
  runAction: async (execute: (context: ActionContext) => Promise<Result<unknown>>, message: string) => {
    const result = await execute({ actor: specialDeleter(), services: {} as ActionContext["services"] });
    return result.ok ? { status: "success", data: result.data, message } : { status: "error", message: result.message };
  },
}));

beforeEach(() => createUser.mockReset());

it("exibe as credenciais geradas em um novo cadastro sem vínculo", async () => {
  createUser.mockResolvedValue({ data: { user: { id: "new-user" } }, error: null });
  const form = new FormData();
  form.set("fullName", "Usuário de teste");
  const result = await provisionCouncilAccess(null, form);
  expect(result).toMatchObject({ status: "success", data: { email: expect.stringMatching(/@acesso\.invalid$/), password: expect.any(String), councils: [] } });
  expect(createUser).toHaveBeenCalledWith(expect.objectContaining({
    email: result.status === "success" ? result.data?.email : "",
    password: result.status === "success" ? result.data?.password : "",
    email_confirm: true,
  }));
});

it("não cria a conta se diretor ou colaborador for marcado em mais de um órgão", async () => {
  const form = new FormData();
  form.set("fullName", "Ana do painel");
  form.append("access", "11111111-1111-4111-8111-111111111111");
  form.append("access", "22222222-2222-4222-8222-222222222222");
  form.set("role:11111111-1111-4111-8111-111111111111", "director");
  form.set("role:22222222-2222-4222-8222-222222222222", "viewer");
  expect(await provisionCouncilAccess(null, form)).toMatchObject({
    status: "error",
    message: expect.stringContaining("um órgão"),
  });
  expect(createUser).not.toHaveBeenCalled();
});

it("explica que um e-mail já cadastrado pode ser vinculado como usuário existente", async () => {
  createUser.mockResolvedValue({ error: { code: "email_exists", status: 422 } });
  const form = new FormData();
  form.set("fullName", "Usuário de teste");
  form.set("email", "teste@example.com");
  expect(await provisionCouncilAccess(null, form)).toMatchObject({ status: "error", message: expect.stringContaining("Usuário existente") });
});
