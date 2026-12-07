import type { ReactNode } from "react";
import Link from "next/link";
import { ReturnLink } from "./contextual-link";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  title: string;
  description?: string;
  /** Linha curta acima do título (contexto da seção). */
  eyebrow?: string;
  /** Ações principais (botões) alinhadas à direita. */
  actions?: ReactNode;
  backHref?: string;
  backLabel?: string;
  returnToPath?: string;
}

export function PageHeader({ title, description, eyebrow, actions, backHref, backLabel = "Voltar", returnToPath }: PageHeaderProps) {
  return (
    <header className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-border pb-4">
      <div className="min-w-0 flex-1 basis-[18rem]">
        {backHref ? (returnToPath ? <ReturnLink expectedPath={returnToPath} className="mb-3 inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><ArrowLeft className="size-4 shrink-0" aria-hidden />{backLabel}</ReturnLink> : <Link href={backHref} className="mb-3 inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><ArrowLeft className="size-4 shrink-0" aria-hidden />{backLabel}</Link>) : null}
        {eyebrow ? (
          <p className="mb-1.5 text-[0.7rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">{eyebrow}</p>
        ) : null}
        <h1 className="break-words font-heading text-2xl font-semibold leading-tight tracking-tight text-primary sm:text-[1.95rem]">{title}</h1>
        <span className="mt-2.5 block h-0.5 w-10 rounded-full bg-highlight" aria-hidden />
        {description ? <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{description}</p> : null}
      </div>
      {actions ? <div className="flex max-w-full shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
    </header>
  );
}

/** Rótulo de seção no padrão institucional (tracking largo, caixa alta). */
export function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">{children}</p>;
}
