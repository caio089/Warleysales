import { Suspense, type ReactNode } from "react";
import { AuthenticatedShell } from "./authenticated-shell";

/**
 * Com Cache Components, a leitura de sessão (cookies) é dinâmica e precisa ficar atrás de
 * <Suspense>. Fallback nulo evita exibir tela de "Carregando…" durante transições.
 */
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <AuthenticatedShell>{children}</AuthenticatedShell>
    </Suspense>
  );
}
