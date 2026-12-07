"use client";

import { startTransition, useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { assignMembershipFormAction, removeMembershipFormAction, setStaffCategoryFormAction } from "@/modules/identity/council-actions";
import { provisionCouncilAccess } from "@/modules/identity/provision-action";
import { ActionForm } from "@/shared/ui/forms/action-form";
import { SelectField } from "@/shared/ui/forms/fields";

import { COUNCIL_ROLES, COUNCIL_ROLE_LABELS } from "@/shared/lib/authz/navigation";
import { STAFF_CATEGORIES, STAFF_CATEGORY_LABELS } from "@/modules/identity/schemas";

type Option = { value: string; label: string };

function ProvisionCouncilForm({ councils }: { councils: Option[] }) {
  const [state, action, pending] = useActionState<Awaited<ReturnType<typeof provisionCouncilAccess>> | null, FormData>(
    provisionCouncilAccess,
    null,
  );
  const [visible, setVisible] = useState<Record<string, boolean>>({});
  const roles = COUNCIL_ROLES.map((value) => ({ value, label: COUNCIL_ROLE_LABELS[value] }));
  return (
    <div>
      <form onSubmit={(event) => {
        event.preventDefault();
        if (pending) return;
        const form = new FormData(event.currentTarget);
        startTransition(() => action(form));
      }} className="space-y-4">
        <label className="block text-sm">
          Nome completo
          <Input name="fullName" autoComplete="off" minLength={2} maxLength={120} required className="mt-1" />
        </label>
        <label className="block text-sm">
          E-mail de login
          <Input type="email" name="email" autoComplete="off" className="mt-1" />
        </label>
        <p className="text-sm text-muted-foreground">A senha é gerada aqui e não é enviada por e-mail. Entregue o acesso pessoalmente. Sem e-mail, o sistema cria um login interno, sem recuperação por caixa postal.</p>
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">O que esta pessoa pode ver</legend>
          <p className="text-sm text-muted-foreground">Marque os órgãos com acesso. O que ficar desmarcado ela não vê. Diretor e colaboradores só podem ficar em um órgão.</p>
          {councils.length === 0 ? (
            <p className="text-sm text-muted-foreground">Nenhum órgão ativo para vincular.</p>
          ) : (
            <ul className="max-h-72 space-y-2 overflow-y-auto rounded-lg border border-border p-2">
              {councils.map((council) => {
                const checked = Boolean(visible[council.value]);
                return (
                  <li key={council.value} className="grid gap-2 rounded-md px-2 py-2 sm:grid-cols-[1fr_11rem] sm:items-center">
                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        name="access"
                        value={council.value}
                        checked={checked}
                        onChange={(event) => setVisible((current) => ({ ...current, [council.value]: event.target.checked }))}
                      />
                      <span>
                        <span className="font-medium">{council.label}</span>
                        <span className="ml-2 text-xs text-muted-foreground">{checked ? "Pode ver" : "Sem acesso"}</span>
                      </span>
                    </label>
                    <select
                      name={`role:${council.value}`}
                      aria-label={`Papel em ${council.label}`}
                      disabled={!checked}
                      defaultValue="viewer"
                      className="h-9 rounded-lg border border-input bg-card px-2 text-sm disabled:opacity-50"
                    >
                      {roles.map((role) => <option key={role.value} value={role.value}>{role.label}</option>)}
                    </select>
                  </li>
                );
              })}
            </ul>
          )}
        </fieldset>
        <Button type="submit" disabled={pending}>{pending ? "Criando…" : "Criar acesso e gerar senha"}</Button>
      </form>
      {!pending && state?.status === "error" && <p role="alert" className="mt-3 text-sm">{state.message}</p>}
      {!pending && state?.status === "success" && state.data && (
        <div role="status" className="mt-3 space-y-2 rounded-md border p-3 text-sm">
          <p>Login: {state.data.email}</p>
          <label className="block">Senha gerada, não enviada por e-mail
            <Input readOnly value={state.data.password} className="mt-1" />
          </label>
          <p>Copie a senha agora e entregue pessoalmente. Ela não aparece de novo depois que você sair desta página.</p>
          <p>{state.data.councils.length > 0 ? `${state.data.councils.length} órgão(s) com acesso.` : "Nenhum órgão vinculado. Ela entra, mas ainda não vê painel de órgão."}</p>
        </div>
      )}
    </div>
  );
}

export function MembershipForms({
  users,
  councils,
  roles,
  memberships,
  creationCouncils,
}: {
  users: Option[];
  councils: Option[];
  roles: Option[];
  memberships: Option[];
  creationCouncils?: Option[];
}) {
  const [createAccount, setCreateAccount] = useState(false);
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section id="vincular-usuario" aria-labelledby="vincular" className="surface-card p-6">
        <h2 id="vincular" className="mb-1 font-heading text-lg font-medium tracking-tight text-primary">Vincular usuário</h2>
        {creationCouncils && (
          <fieldset className="mb-4 flex flex-wrap gap-4 text-sm">
            <legend className="sr-only">Tipo de cadastro</legend>
            <label className="flex items-center gap-2">
              <input type="radio" name="account-mode" checked={!createAccount} onChange={() => setCreateAccount(false)} />
              Usuário existente
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="account-mode" checked={createAccount} onChange={() => setCreateAccount(true)} />
              Criar usuário
            </label>
          </fieldset>
        )}
        {createAccount && creationCouncils ? (
          <ProvisionCouncilForm councils={creationCouncils} />
        ) : users.length === 0 || councils.length === 0 ? (
          <p className="text-sm text-muted-foreground">É preciso ter um usuário cadastrado e uma organização para criar o vínculo.</p>
        ) : (
          <ActionForm action={assignMembershipFormAction} submitLabel="Salvar vínculo">
            {(e) => (
              <>
                <SelectField name="userId" label="Usuário" required options={users} errors={e.userId} />
                <SelectField name="councilId" label="Órgão ou empresa" required options={councils} errors={e.councilId} />
                <SelectField name="role" label="Papel" required options={roles} errors={e.role} />
              </>
            )}
          </ActionForm>
        )}
      </section>
      {memberships.length > 0 ? (
        <section aria-labelledby="remover" className="surface-card p-6">
          <h2 id="remover" className="mb-4 font-heading text-lg font-medium tracking-tight text-primary">Remover vínculo</h2>
          <ActionForm action={removeMembershipFormAction} submitLabel="Remover" submitVariant="destructive">
            {(e) => <SelectField name="membershipKey" label="Vínculo" required options={memberships} errors={e.userId ?? e.councilId} />}
          </ActionForm>
        </section>
      ) : null}
    </div>
  );
}

export function StaffCategoryForm({ users }: { users: Option[] }) {
  return <section className="surface-card p-6">
    <h2 className="mb-3 font-heading text-lg font-medium text-primary">Classificação para relatórios de equipe</h2>
    <ActionForm action={setStaffCategoryFormAction} submitLabel="Salvar classificação">
      {(errors) => <>
        <SelectField name="userId" label="Usuário" required options={users} errors={errors.userId} />
        <SelectField name="category" label="Classificação" required options={STAFF_CATEGORIES.map((value) => ({ value, label: STAFF_CATEGORY_LABELS[value] }))} errors={errors.category} />
      </>}
    </ActionForm>
  </section>;
}
