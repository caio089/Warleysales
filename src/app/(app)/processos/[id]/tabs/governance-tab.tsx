"use client";

import type { ProcessStatus } from "@/modules/processes/domain/process-status";
import { ProcessActions } from "../process-actions";

export interface GovernanceTabProps {
  processId: string;
  status: ProcessStatus;
  canChangeStatus: boolean;
  canRegisterClosing: boolean;
  closingReportRegistered: boolean;
  documentalComplete: boolean;
}

/** Aba Governança: ciclo de vida, status e encerramento formal. */
export function GovernanceTab({
  processId,
  status,
  canChangeStatus,
  canRegisterClosing,
  closingReportRegistered,
  documentalComplete,
}: GovernanceTabProps) {
  return (
    <div className="space-y-6">
      <section
        aria-labelledby="governanca-heading"
        className="surface-card p-5 sm:p-6"
      >
        <div className="flex flex-col gap-1">
          <h2
            id="governanca-heading"
            className="font-heading text-base font-semibold text-foreground sm:text-lg"
          >
            Governança & Situação Administrativa
          </h2>
          <p className="text-xs text-muted-foreground sm:text-sm">
            Controle do ciclo de vida, transições de status e encerramento formal do processo.
          </p>
        </div>
      </section>

      <ProcessActions
        processId={processId}
        status={status}
        canChangeStatus={canChangeStatus}
        canRegisterClosing={canRegisterClosing}
        closingReportRegistered={closingReportRegistered}
        documentalComplete={documentalComplete}
      />
    </div>
  );
}
