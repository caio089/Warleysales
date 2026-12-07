import { currentFortalezaMonth, isValidMonthKey } from "@/modules/reports/detailed-download";
import { loadScreen } from "@/server/screen";
import { can, canReportOnPerson } from "@/shared/lib/authz/policy";
import { fail, ok } from "@/shared/lib/result";
import { Screen } from "@/shared/ui/screen";
import { ReportDownloadGrid } from "./report-download-grid";

const first = (value: string | string[] | undefined): string | undefined =>
  Array.isArray(value) ? value[0] : value;

/**
 * Central de Relatórios sem prévia: carrega apenas órgãos autorizados e colaboradores
 * elegíveis para liberar o download direto em PDF com um clique.
 */
export async function ReportCentral({ raw }: { raw: Record<string, string | string[] | undefined> }) {
  const defaultMonth = currentFortalezaMonth();
  const rawCouncilId = first(raw.councilId);
  const rawMonth = first(raw.month);

  const result = await loadScreen(async ({ services, actor }) => {
    const canViewAnyReport =
      actor.isCentralAdmin || actor.memberships.some((membership) => can(actor, "report.view", membership.councilId));
    if (!canViewAnyReport) {
      return fail("FORBIDDEN", "Você não tem permissão para consultar relatórios.");
    }

    const [councilsRes, directoryRes] = await Promise.all([
      services.councils.list(actor),
      services.memberships.reportDirectory(actor),
    ]);

    if (!councilsRes.ok) return councilsRes;

    const councils = councilsRes.data
      .filter((council) => actor.isCentralAdmin || can(actor, "report.view", council.id))
      .map((council) => ({
        id: council.id,
        acronym: council.acronym,
        name: council.name,
      }))
      .sort((a, b) => a.acronym.localeCompare(b.acronym, "pt-BR"));

    const collaborators = directoryRes.ok
      ? directoryRes.data
          .filter((person) => canReportOnPerson(actor, person.id))
          .map((person) => ({
            id: person.id,
            fullName: person.fullName?.trim() || person.id.slice(0, 8),
          }))
          .sort((a, b) => a.fullName.localeCompare(b.fullName, "pt-BR"))
      : [];

    const initialCouncilId = councils.some((council) => council.id === rawCouncilId)
      ? rawCouncilId
      : undefined;

    return ok({
      councils,
      collaborators,
      initialCouncilId,
      initialMonth: isValidMonthKey(rawMonth) ? rawMonth : undefined,
    });
  });

  return (
    <Screen result={result}>
      {(data) => (
        <ReportDownloadGrid
          councils={data.councils}
          collaborators={data.collaborators}
          defaultMonth={defaultMonth}
          initialCouncilId={data.initialCouncilId}
          initialMonth={data.initialMonth}
        />
      )}
    </Screen>
  );
}
