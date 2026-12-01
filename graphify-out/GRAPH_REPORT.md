# Graph Report - Warleysales  (2026-12-01)

## Corpus Check
- 616 files · ~294,100 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 2, .css 2, .example 1)

## Summary
- 3750 nodes · 13056 edges · 171 communities (138 shown, 33 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 463 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cac2767a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- service-support.ts
- container.ts
- orders/schemas.ts
- detailed.ts
- atas/actions.ts
- vitest
- SupabaseContractRepository
- InMemoryAtaRepository
- inventory/service.ts
- dashboard/page.tsx
- formalizations.ts
- can
- apply_all.sql
- notifications/service.ts
- Tarefas
- relatorios/page.tsx
- InMemoryMaterialOrderRepository
- public.receive_purchase_request
- transfers/schemas.ts
- compact-document-row.tsx
- package.json
- request-facets.ts
- service-support.ts
- meetings.ts
- action-runner.ts
- audit-trail-tab.tsx
- plan-calendar.ts
- db.ts
- navigation.ts
- documentation-tab.tsx
- new-contract-form.tsx
- react
- public.profiles
- fail
- pdf.ts
- public.correct_purchase_request
- Result
- Button
- 20261102000006_fk_indexes.sql
- processes/actions.ts
- flow-guide.tsx
- atas/extract-pdf/route.ts
- app-shell.tsx
- briefing.ts
- public.record_meeting_evidence
- extract-request/route.ts
- service-support.ts
- react
- apply_all.sql
- audit/service.ts
- product-field.tsx
- formalization.ts
- Proposta funcional — página inicial Warley Gestão Operacional
- contracts/extract-pdf/route.ts
- file-upload.tsx
- request-template.ts
- log
- parseCurrencyInput
- appointment-actions.ts
- getSession
- analysis.ts
- components.json
- identity.ts
- Auditoria de desempenho do Warley
- RetentionRepository
- formatCurrency
- solicitacoes/[id]/page.tsx
- compilerOptions
- toast-store.ts
- runAction
- compilerOptions
- callback-server.mjs
- process-history.ts
- Design Spec: Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel"
- createSupabaseRepositories
- react-dom
- Actor
- ActionForm
- formalizations/actions.ts
- import-pca-crcpi-2027.mjs
- public.schedule_calendar_follow_up
- calendar-report.ts
- PDFReport
- Global Constraints
- public.receive_purchase_request_for_selected_contract
- scripts
- Especificação de Design: Vínculo Solicitação-Processo e Painel Rápido de Anexagem
- diffInDays
- 2. Requisitos e Casos de Uso
- Arquitetura proposta
- Proposta de experiência simplificada
- adapters/purchases.ts
- time.ts
- process-view.tsx
- pg_temp.act_as
- formalizations/actions.ts
- @playwright/test
- cnpj.ts
- purchases/service.ts
- groq.ts
- concorrencia.sh
- bundle-migrations.sh script
- vercel.json
- Fase 1 — Descoberta e Arquitetura (fonte da verdade)
- Global Constraints
- atas/service.ts
- retention-forms.tsx
- Documento de Design Técnico: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria
- Documento de Design Técnico: Redesign Visual e Arquitetura em Abas da Página de Processos
- Global Constraints
- Plano de testes e validação UX
- dashboard-query.ts
- briefing-card.tsx
- pdf/route.ts
- Execução local, deploy e backups
- meeting-ai/route.ts
- retention-forms.tsx
- whatsapp.ts
- sidebar-nav.tsx
- Validação realmente executada
- process-attachment-sheet.tsx
- Global Constraints
- Checklist de execução
- Execução dos blocos 1 e 2
- 4. Fluxos de acesso rápido
- Pendências e limitações conhecidas
- notification-destination.ts
- Relatório de alterações recentes
- Plano de testes
- Graphify neste repositório
- E2E
- SupabaseMeetingRepository
- Avisos de vencimento por e-mail
- README.md
- Documento de Design Técnico: Onda 3 — Documentos Adicionais nos Processos, Centralização da Navegação e UI de Reuniões
- AGENTS.md
- Relatórios em PDF
- 12-orgaos-e-empresas.md
- 02-permissoes.md
- 09-reunioes-audio.md
- 10-cadastro-contrato-pdf.md
- AuditRecorder
- reports/service.ts
- plan-dossier-card.tsx
- processes.ts
- council-picker.tsx
- InMemoryNotificationRepository
- Arquitetura (estado atual da implementação)
- atas.ts
- processes.ts
- loadProcessDocumentsAction
- identity/actions.ts

## God Nodes (most connected - your core abstractions)
1. `ok()` - 301 edges
2. `fail()` - 233 edges
3. `Result` - 206 edges
4. `Actor` - 134 edges
5. `next` - 121 edges
6. `vitest` - 115 edges
7. `react` - 98 edges
8. `runAction()` - 87 edges
9. `can()` - 83 edges
10. `unwrap()` - 80 edges

## Surprising Connections (you probably didn't know these)
- `Task 3: Orquestração na Criação de Solicitação (`createProcess`)` --references--> `ProcessService`  [INFERRED]
  docs/superpowers/plans/2026-11-10-solicitacao-processo-anexagem.md → src/modules/processes/service.ts
- `Task 3: Server Actions e Interfaces de Pedidos no Portal do Órgão e Fila de Warley` --references--> `MaterialOrderService`  [INFERRED]
  docs/superpowers/plans/2026-11-10-onda2-pedidos-justificativas-auditoria.md → src/modules/orders/service.ts
- `Task 2: Provisionamento Automático de Estoque Bloqueado pela Solicitação` --references--> `InventoryService`  [INFERRED]
  docs/superpowers/plans/2026-11-10-onda1-estoque-formalizacao-economia.md → src/modules/inventory/service.ts
- `Task 6: Segmentação de Estoque (Bloqueado, Pronto para Uso, Utilizado, % Liberado)` --references--> `InventoryService`  [INFERRED]
  docs/superpowers/plans/2026-11-10-onda1-estoque-formalizacao-economia.md → src/modules/inventory/service.ts
- `Task 2: Redesign Executivo do Briefing de IA (`BriefingCard`)` --references--> `BriefingFacts`  [INFERRED]
  docs/superpowers/plans/2026-11-11-redesign-visao-geral-e-meu-painel.md → src/modules/insights/briefing.ts

## Import Cycles
- None detected.

## Communities (171 total, 33 thin omitted)

### Community 0 - "service-support.ts"
Cohesion: 0.10
Nodes (23): changeMeetingStatus(), MEETING_TRANSITIONS, MeetingStatus, ActionItem, actionItemSchema, changeMeetingStatusSchema, Meeting, meetingDetailsSchema (+15 more)

### Community 1 - "container.ts"
Cohesion: 0.14
Nodes (37): Contratos de serviço, Task 3: Serviço de Formalização e Veredito de Warley (`FormalizationService`), Task 2: Serviços de Domínio e Repositórios de Pedidos de Materiais, InMemoryAtaRepository, AtaService, setup(), InMemoryAuditRepository, AuditService (+29 more)

### Community 2 - "orders/schemas.ts"
Cohesion: 0.12
Nodes (20): Task 1: Migração SQL e Modelo de Domínio de Pedidos de Materiais (`material_orders`), approveMaterialOrder(), approveOrder, cancelMaterialOrder(), cancelOrder, changeMaterialOrderStatus(), changeOrderStatus, createMaterialOrder() (+12 more)

### Community 3 - "detailed.ts"
Cohesion: 0.16
Nodes (18): pdf-lib@^1.17.1, pdf-lib, auditEvents(), buildDetailedReport(), date(), DetailedFilter, DetailedKind, DetailedReport (+10 more)

### Community 4 - "atas/actions.ts"
Cohesion: 0.44
Nodes (8): ataStepFormAction(), createAtaFormAction(), linkAtaProcessFormAction(), optionalId(), processReturnPath(), readProcessItems(), setAllocationsFormAction(), toNumber()

### Community 5 - "vitest"
Cohesion: 0.08
Nodes (44): vitest, loadLookupsMock, loadScreenMock, loadScreenMock, { loadScreenMock, loadLookupsMock }, activeAta(), manager(), input (+36 more)

### Community 6 - "SupabaseContractRepository"
Cohesion: 0.24
Nodes (5): ContractRow, SupabaseContractRepository, toContract(), toPayload(), toNumber()

### Community 7 - "InMemoryAtaRepository"
Cohesion: 0.05
Nodes (17): InMemoryContractRepository, FailingRepository, InMemoryDocumentRepository, InMemoryStorage, InMemoryFormalizationRepository, createProcessWithProgress(), Ctx, PDF (+9 more)

### Community 8 - "inventory/service.ts"
Cohesion: 0.07
Nodes (50): Task 1: Migração SQL e Entidades de Domínio (Formalizações e Estoque Bloqueado), none, classifyStockLevel(), CRITICAL_RATIO, reconciliationDifference(), StockLevel, stockLevelLabel, applyMovement() (+42 more)

### Community 9 - "dashboard/page.tsx"
Cohesion: 0.05
Nodes (85): 5. Componentes existentes a reutilizar e mudanças propostas, Task 3: Reestruturação da Visão Geral em 4 KPIs Mestres e Grid 2 Colunas Balanceadas, ApprovalQueue(), ApprovalQueueProps, PendingApprovalItem, CouncilWorkspace(), CouncilWorkspaceProps, DashboardFilters() (+77 more)

### Community 10 - "formalizations.ts"
Cohesion: 0.22
Nodes (6): FormalizationStatus, FormalizationFilter, FormalizationRow, fromRow(), SupabaseFormalizationRepository, toRow()

### Community 11 - "can"
Cohesion: 0.08
Nodes (14): ProcessFormalization, FormalizationRepository, FormalizationService, SavingsSummary, ProfileSummary, context(), authorize(), can() (+6 more)

### Community 12 - "apply_all.sql"
Cohesion: 0.04
Nodes (71): contract_ata_items_ata_item_id_idx, contract_ata_items_contract_id_idx, contract_ata_process_insert, contract_ata_process_update, contract_receipt_line_integrity, contract_receipt_lines_contract_idx, contracts_ata_id_idx, idx_ata_allocations_council_id (+63 more)

### Community 13 - "notifications/service.ts"
Cohesion: 0.11
Nodes (16): AlertEntityType, AlertMilestone, digestMessage(), dispatchNotificationEmails(), EmailDispatchSummary, EmailMessage, EmailSender, groupByRecipient() (+8 more)

### Community 14 - "Tarefas"
Cohesion: 0.06
Nodes (32): Ordem e checkpoints, Regras, Roadmap de implementação, Tarefas, UX-01 — Verificar isolamento E2E existente, UX-02 — Tornar compra/recebimento íntegros, UX-03 — Verificar policy e guards por serviço, UX-04 — Corrigir ajuste e linhas de solicitação (+24 more)

### Community 15 - "relatorios/page.tsx"
Cohesion: 0.10
Nodes (27): ACTION_LABELS, AuditTrailFilters, AuditTrailTab(), AuditTrailTabProps, ENTITY_LABELS, extractJustificationOrDetails(), formatActionLabel(), formatEntityLabel() (+19 more)

### Community 17 - "public.receive_purchase_request"
Cohesion: 0.06
Nodes (34): public.append_commitment_event(), public.save_ata(), public.save_contract(), trg_ata_commitments_immutable, trg_ata_extensions_immutable, trg_contract_amendments_immutable, public.append_commitment_event(), trg_ata_commitments_no_truncate (+26 more)

### Community 18 - "transfers/schemas.ts"
Cohesion: 0.17
Nodes (10): TransferStatus, InMemoryTransferRepository, TransferRepository, advanceTransferSchema, requestTransferSchema, Transfer, TransferEvent, TransferItem (+2 more)

### Community 19 - "compact-document-row.tsx"
Cohesion: 0.15
Nodes (30): Task 6: Painel Lateral (*Sheet*) de Anexagem Rápida em `/processos`, 4.3. Componente `ProcessAttachmentSheet` em `/processos`, ArchiveDocumentButton(), CompactDocumentFile, CompactDocumentRow(), handleDownload(), handleFileSelected(), uploadOne() (+22 more)

### Community 20 - "package.json"
Cohesion: 0.05
Nodes (46): eslintConfig, dependencies, class-variance-authority@^0.7.1, cn@^0.5.2, gsap@^3.15.0, @gsap/react@^2.1.2, lucide-react@^1.66.0, next@16.4.6 (+38 more)

### Community 21 - "request-facets.ts"
Cohesion: 0.16
Nodes (20): citedInstruments(), expiryFromText(), guardNatureza(), identifyPlanDate(), joinedNotes(), MONTH_NAME, MONTH_ORDER, NATUREZA_ORDER (+12 more)

### Community 22 - "service-support.ts"
Cohesion: 0.16
Nodes (17): ExtensionRequest, original, addAmendment(), AmendmentInput, ContractAmendment, ContractTerms, currentTerms(), elapsedPercent() (+9 more)

### Community 23 - "meetings.ts"
Cohesion: 0.22
Nodes (6): SupabaseMeetingRepository, toMeeting(), toPayload(), toPayload(), callRpc(), toDateOrNull()

### Community 24 - "action-runner.ts"
Cohesion: 0.15
Nodes (19): zod, provisionCouncilAccess(), schema, submit(), meetingReviewAction(), saveProcessContractingMode(), saveProcessEstimatedValue(), documentExceptionAction() (+11 more)

### Community 25 - "audit-trail-tab.tsx"
Cohesion: 0.12
Nodes (6): SupabaseNotificationRepository, SupabaseMaterialOrderRepository, SupabaseRetentionRepository, toIso(), unwrap(), SupabaseJobRunRepository

### Community 26 - "plan-calendar.ts"
Cohesion: 0.15
Nodes (16): MonthDialog(), CalendarKind, calendarMarks(), CalendarSource, countsByMonth(), exactCalendarDate(), MONTH_FROM_LABEL, MONTH_TOKEN (+8 more)

### Community 27 - "db.ts"
Cohesion: 0.10
Nodes (18): @supabase/supabase-js, BalanceRow, MaterialRow, toMovement(), toNotification(), OrderItemRow, OrderRow, toOrder() (+10 more)

### Community 28 - "navigation.ts"
Cohesion: 0.18
Nodes (10): STAFF_CATEGORIES, AccessContext, ALL_ROLES, COUNCIL_ROLE_LABELS, COUNCIL_ROLES, NAV_GROUPS, NAV_ITEMS, NavGroup (+2 more)

### Community 29 - "documentation-tab.tsx"
Cohesion: 0.17
Nodes (14): buildInitialDrafts(), PriceResearchForm(), PriceResearchSummary(), DocumentationTabProps, PriceResearchItemInput, PriceResearchLine, sumPriceResearchLines(), changeProcessStatusSchema (+6 more)

### Community 30 - "new-contract-form.tsx"
Cohesion: 0.25
Nodes (11): addAmendmentFormAction(), closeContractFormAction(), createContractFormAction(), linkContractProcessFormAction(), optionalNumber(), optionalText(), processReturnPath(), calculateContractAtaValue() (+3 more)

### Community 31 - "react"
Cohesion: 0.06
Nodes (106): nextConfig, lucide-react, next, AuditPage(), AuditPageProps, Content(), metadata, one() (+98 more)

### Community 32 - "public.profiles"
Cohesion: 0.12
Nodes (32): public.administrative_processes, public.ata_allocations, public.ata_commitments, public.ata_extensions, public.ata_items, public.attachments, public.contract_amendments, public.contracts (+24 more)

### Community 33 - "fail"
Cohesion: 0.09
Nodes (18): isVisibleAttachment(), refreshCompletion(), evaluateCleanupEligibility(), buildSnapshot(), formatProcessNumber(), parseProcessNumber(), calculateProgress(), AdministrativeProcess (+10 more)

### Community 34 - "pdf.ts"
Cohesion: 0.16
Nodes (23): ACTION_LABELS, auditDetails(), auditReportPdf(), ChartColor, ChartDatum, COLORS, createBase(), dateTime() (+15 more)

### Community 35 - "public.correct_purchase_request"
Cohesion: 0.11
Nodes (16): trg_audit_logs_immutable, idx_administrative_processes_created_by, idx_audit_logs_actor_id, public.correct_purchase_request(), public.set_document_exception(), public.set_process_estimated_value(), public.set_process_validity_start_date(), public.set_process_contracting_mode() (+8 more)

### Community 36 - "Result"
Cohesion: 0.11
Nodes (3): Council, Supplier, Result

### Community 37 - "Button"
Cohesion: 0.10
Nodes (28): ComponentShowcase(), fixtureOrder, props, rows, MeetingDialog(), MeetingDialogProps, openProcessAttachment(), ProcessAttachmentSheet() (+20 more)

### Community 38 - "20261102000006_fk_indexes.sql"
Cohesion: 0.04
Nodes (46): public.apply_stock_mutation(), public.save_purchase_request(), public.save_transfer(), trg_stock_movements_immutable, idx_attachments_council_id, idx_attachments_type_code, idx_attachments_uploaded_by, idx_councils_responsible_user_id (+38 more)

### Community 39 - "processes/actions.ts"
Cohesion: 0.17
Nodes (14): ProcessActions(), ProcessActionsProps, GovernanceTab(), GovernanceTabProps, BASE_PROPS, changeProcessStatusFormAction(), classifyProcessFormAction(), createProcessFormAction() (+6 more)

### Community 40 - "flow-guide.tsx"
Cohesion: 0.17
Nodes (7): PROCESS_FLOW_STEPS, REQUEST_FLOW_STEPS, REQUEST_LIFECYCLE, REQUEST_RAIL_ALIAS, FlowStep, LifecycleStep, NextStepProps

### Community 41 - "atas/extract-pdf/route.ts"
Cohesion: 0.11
Nodes (19): ai@^7.0.159, @ai-sdk/groq@^4.0.74, unpdf@^1.6.2, ai, @ai-sdk/groq, unpdf, POST(), POST() (+11 more)

### Community 42 - "app-shell.tsx"
Cohesion: 0.31
Nodes (7): NavigationFixture(), AppShell(), AppShellProps, getServerSidebarSnapshot(), getSidebarSnapshot(), subscribeSidebar(), PageReveal()

### Community 43 - "briefing.ts"
Cohesion: 0.29
Nodes (8): BRIEFING_SYSTEM_PROMPT, briefingSchema, buildBriefingFacts(), coerceBriefing(), extractJsonObjects(), OperationalBriefing, parseBriefingText(), emptySummary

### Community 44 - "public.record_meeting_evidence"
Cohesion: 0.14
Nodes (16): public.save_meeting(), idx_meeting_action_items_meeting_id, idx_meeting_action_items_responsible_id, idx_meetings_created_by, idx_meetings_minutes_registered_by, keep_meeting_task_completion, private.keep_meeting_task_completion(), public.meeting_attendance (+8 more)

### Community 45 - "extract-request/route.ts"
Cohesion: 0.16
Nodes (15): mammoth@^1.13.0, mammoth, xlsx, POST(), detectRequestDocument(), extractRequestDocumentText(), extractSpreadsheetText(), extractWordText() (+7 more)

### Community 46 - "service-support.ts"
Cohesion: 0.12
Nodes (15): ApproveMaterialOrderInput, approveMaterialOrderSchema, CancelMaterialOrderInput, cancelMaterialOrderSchema, CreateMaterialOrderInput, createMaterialOrderItemSchema, createMaterialOrderSchema, materialOrderStatuses (+7 more)

### Community 47 - "react"
Cohesion: 0.05
Nodes (44): FixtureReady(), FixtureLayout(), @base-ui/react@^1.9.0, @base-ui/react, react, AuthenticatedShell(), weekdays, FormalizationQueue() (+36 more)

### Community 48 - "apply_all.sql"
Cohesion: 0.06
Nodes (87): administrative_processes_responsible_id_idx, administrative_processes_responsible_membership, calendar_appointments_scope_date_idx, check_staff_membership, council_memberships_one_director, idx_administrative_processes_created_by, idx_attachments_council_id, idx_attachments_type_code (+79 more)

### Community 49 - "audit/service.ts"
Cohesion: 0.12
Nodes (16): Global Constraints, Plano de Implementação: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria, Task 3: Server Actions e Interfaces de Pedidos no Portal do Órgão e Fila de Warley, Task 5: Trilha de Auditoria Multidimensional (Filtros Avançados no Serviço e Adapters), Task 6: Reformulação da Página de Relatórios e Tela de Auditoria com Abas e Filtros, Task 7: Consolidação Geral, `db:bundle`, `db:check`, Testes 100% e Build, AuditRepository, parseDateRange() (+8 more)

### Community 50 - "product-field.tsx"
Cohesion: 0.38
Nodes (7): ProductField(), ProductFieldProps, exactProduct(), filterProducts(), normalizeProductQuery(), ProductOption, options

### Community 51 - "formalization.ts"
Cohesion: 0.18
Nodes (12): contractedItemSchema, formalizationStatuses, formalizationStatusSchema, HomologateFormalizationInput, homologateFormalizationSchema, InstrumentType, instrumentTypes, instrumentTypeSchema (+4 more)

### Community 52 - "Proposta funcional — página inicial Warley Gestão Operacional"
Cohesion: 0.18
Nodes (10): 1. Diagnóstico da página atual, 2. Hierarquia proposta, 3. Wireframe detalhado, 6. Valores, estados e mensagens: salvaguardas, 7. Plano incremental, 8. Critérios de validação, Decisões para aprovação, Ordem e redundância observadas (+2 more)

### Community 53 - "contracts/extract-pdf/route.ts"
Cohesion: 0.07
Nodes (41): columns, Kind, kinds, processRows, RouteFixture(), rows, titles, ProcessTableRow (+33 more)

### Community 54 - "file-upload.tsx"
Cohesion: 0.24
Nodes (11): sanitizeFileName(), SIGNATURES, startsWith(), pdf, ValidatedFile, validateUpload(), PreparedUpload, ALLOWED_FILE_TYPES (+3 more)

### Community 55 - "request-template.ts"
Cohesion: 0.15
Nodes (20): GET(), ExtractedPurchaseRequest, buildRequestExcelTemplate(), buildRequestWordTemplate(), escapeXml(), htmlTablesToMatrices(), ITEM_ALIASES, matchAlias() (+12 more)

### Community 56 - "log"
Cohesion: 0.13
Nodes (14): GET, GET, GET, isCronAuthorized(), createCronHandler(), CronHandlerOptions, createResendSender(), createSupabaseJobRunRepository() (+6 more)

### Community 57 - "parseCurrencyInput"
Cohesion: 0.33
Nodes (10): AtaMaterialLine, AtaMaterialsValues(), buildDrafts(), parseMoney(), formatCurrencyDraft(), normalizeCurrencyDecimal(), parseCurrencyInput(), updateCurrencyDraft() (+2 more)

### Community 58 - "appointment-actions.ts"
Cohesion: 0.10
Nodes (19): Conclusões classificadas e prioridade revisada, Diagnóstico validado de UX, Fase 0 — capacidade e resultados finais, Limites e cobertura, Sistema e limites, Escopo e leitura das evidências, Fluxos atuais e ideais, Fluxos por módulo e rota (+11 more)

### Community 59 - "getSession"
Cohesion: 0.18
Nodes (16): GET(), GET(), GET(), Home(), RedirectHome(), detailedReportPdf(), config, proxy() (+8 more)

### Community 60 - "analysis.ts"
Cohesion: 0.30
Nodes (10): ReportAnalysisPanel(), generateReportAnalysis(), analysisSchema, auditSources(), fallbackReportAnalysis(), operationalSources(), parseReportAnalysis(), ReportAnalysis (+2 more)

### Community 61 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 62 - "identity.ts"
Cohesion: 0.11
Nodes (11): MembershipRecord, StaffCategory, MembershipDirectory, CouncilRow, MembershipRow, SupabaseCouncilRepository, SupabaseMembershipRepository, toCouncil() (+3 more)

### Community 63 - "Auditoria de desempenho do Warley"
Cohesion: 0.18
Nodes (10): Arquitetura e caminho dos dados, Auditoria de desempenho do Warley, Diagnóstico executivo, Frontend, API e banco, Gargalos priorizados, IA, Implementação posterior à auditoria, Matriz de regressão (+2 more)

### Community 64 - "RetentionRepository"
Cohesion: 0.17
Nodes (6): InMemoryRetentionRepository, RetentionRepository, CleanupRun, RetentionAuthorization, RetentionHold, HoldRow

### Community 65 - "formatCurrency"
Cohesion: 0.07
Nodes (50): AtaBalancePanel(), AtaBalanceRow, buildAtaBalanceRows(), AtaPage(), Content(), metadata, matchPdfItems(), ContractAtaOption (+42 more)

### Community 66 - "solicitacoes/[id]/page.tsx"
Cohesion: 0.24
Nodes (17): buildStockEntrySources(), RECEIVABLE, StockEntryItem, StockEntrySource, MovementFormProps, Content(), metadata, RequestPage() (+9 more)

### Community 67 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 68 - "toast-store.ts"
Cohesion: 0.16
Nodes (15): geistMono, jakarta, metadata, RootLayout(), dismissToast(), emit(), EMPTY, listeners (+7 more)

### Community 69 - "runAction"
Cohesion: 0.15
Nodes (22): manualDeleteFormAction(), assignMembershipFormAction(), createCouncilFormAction(), removeMembershipFormAction(), setStaffCategoryFormAction(), updateCouncilFormAction(), createMaterialFormAction(), done() (+14 more)

### Community 70 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 71 - "callback-server.mjs"
Cohesion: 0.12
Nodes (10): nextConfig, repoRoot, app, auth, authState, build, handle, require (+2 more)

### Community 72 - "process-history.ts"
Cohesion: 0.36
Nodes (7): buildProcessHistory(), DOCUMENT_LABEL, documentPlacementDates(), documentTypeLabel(), ProcessHistoryInput, REQUEST_EVENT_TITLE, toIso()

### Community 73 - "Design Spec: Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel""
Cohesion: 0.11
Nodes (17): 1. Contexto e Problema, 2. Objetivos e Não-Objetivos, 3.1. Topo & Briefing Executivo de IA, 3.2. Régua de Métricas Estratégicas (4 KPIs Mestres), 3.3. Grid Balanceado em 2 Colunas (50 / 50), 3.4. Rodapé Limpo, 3. Especificação Detalhada da Página "Visão Geral" (`/dashboard`), 4.1. Topo & Barra de Atalhos Rápidos (+9 more)

### Community 74 - "createSupabaseRepositories"
Cohesion: 0.12
Nodes (5): SupabaseInventoryRepository, SupabaseStorage, SupabaseTransferRepository, toTransfer(), createSupabaseRepositories()

### Community 75 - "react-dom"
Cohesion: 0.17
Nodes (9): react-dom, baseAtas, baseContracts, baseDeliveries, baseStock, CompactDocumentRowProps, PENDING_ROW_PROPS, VALID_ROW_PROPS (+1 more)

### Community 76 - "Actor"
Cohesion: 0.14
Nodes (7): Task 4: Justificativa Obrigatória para Encerramento Incompleto (< 100%), 3.3. Repositório e Camada de Domínio, changeRequestStatus(), PurchaseRequestRepository, PurchaseRequest, PurchaseRequestService, Actor

### Community 77 - "ActionForm"
Cohesion: 0.05
Nodes (90): CurrencyFixture(), RetentionForms(), MembershipForms(), Option, ProvisionCouncilForm(), StaffCategoryForm(), MarkReadForm(), NewAtaForm() (+82 more)

### Community 78 - "formalizations/actions.ts"
Cohesion: 0.22
Nodes (15): on_auth_user_created, private.has_council_access(), private.has_council_role(), private.is_central_admin(), public.audit_logs, public.council_memberships, public.councils, public.handle_new_user() (+7 more)

### Community 79 - "import-pca-crcpi-2027.mjs"
Cohesion: 0.11
Nodes (26): assertOk(), buildNote(), cleanText(), contractingForm(), groupLabel(), loadEnv(), main(), moneyBr() (+18 more)

### Community 80 - "public.schedule_calendar_follow_up"
Cohesion: 0.31
Nodes (4): calendar_appointments_root_idx, calendar_appointments_source_idx, calendar_appointments_source_root_unique, public.schedule_calendar_follow_up()

### Community 81 - "calendar-report.ts"
Cohesion: 0.22
Nodes (7): CalendarReportPanelProps, MonthDialogProps, CalendarCouncilSummary, CalendarMonthSummary, CalendarReport, CalendarMark, MONTH_TITLE

### Community 83 - "Global Constraints"
Cohesion: 0.22
Nodes (8): Global Constraints, Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel" Implementation Plan, Task 1: Refatoração do componente compartilhado `KpiCard`, Task 2: Redesign Executivo do Briefing de IA (`BriefingCard`), Task 4: Refatoração da Barra de Atalhos Rápidos do Meu Painel (`ActionHub`), Task 5: Modal de Agendamento de Reuniões no Meu Painel (`MeetingDialog`), Task 6: Reestruturação do Meu Painel em 4 KPIs e Grid 2 Colunas Balanceadas, Task 7: Verificação Integrada de Qualidade (Testes, Typecheck e Build)

### Community 85 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, db:bundle, db:check, db:seed-demo, dev, e2e, lint (+3 more)

### Community 86 - "Especificação de Design: Vínculo Solicitação-Processo e Painel Rápido de Anexagem"
Cohesion: 0.12
Nodes (15): 1. Visão Geral e Contexto, 2. Requisitos e Casos de Uso, 3.1. Banco de Dados (PostgreSQL / Supabase), 3.2. Sequenciamento de Processos (`nextProcessNumber`), 3. Arquitetura e Modelo de Dados, 4.1. Formulário em `/solicitacoes/nova`, 4.2. Card em `/solicitacoes/[id]`, 4. Design de Interface (UI/UX) (+7 more)

### Community 87 - "diffInDays"
Cohesion: 0.35
Nodes (7): ALERT_MILESTONES, AlertCandidate, dedupKey(), DueAlert, reachedMilestone(), selectDueAlerts(), diffInDays()

### Community 88 - "2. Requisitos e Casos de Uso"
Cohesion: 0.13
Nodes (14): 1. Visão Geral e Objetivos, 2. Requisitos e Casos de Uso, 3.1. Migração PostgreSQL / Supabase, 3.2. Serviços e Ações, 3. Modelo de Dados e Arquitetura, 4. Segurança, Permissões e Auditoria, 5. Estratégia de Testes, Especificação de Design: Onda 1 — Estoque Bloqueado, Formalização, Economia e Usabilidade (+6 more)

### Community 89 - "Arquitetura proposta"
Cohesion: 0.12
Nodes (15): Arquitetura proposta, Ações e integridade, Consultas, atualização e performance, Estados explícitos, Estrutura lógica existente a preservar, Formulários e acessibilidade, Indicadores e domínios, Integrações e segurança operacional (+7 more)

### Community 90 - "Proposta de experiência simplificada"
Cohesion: 0.14
Nodes (13): Decisões pendentes e salvaguardas, Diagnóstico, Exemplos de tela, Fluxos atuais versus proposta, Início proposto, Menu proposto, Nomes recomendados, Objetivo e limites (+5 more)

### Community 91 - "adapters/purchases.ts"
Cohesion: 0.25
Nodes (5): AtomicDecision, LinkedRequestNotesRow, SupabasePurchaseRequestRepository, toRequest(), rpcOutcomeToResult()

### Community 92 - "time.ts"
Cohesion: 0.08
Nodes (48): AtaValidityField(), applyStart(), onBrChange(), firstDayOfMonth(), QuickDateButton(), validStartDateFromInput(), AgendaBoard(), dateLabel() (+40 more)

### Community 93 - "process-view.tsx"
Cohesion: 0.12
Nodes (20): PROCESS_TAB_IDS, processTabFromSearch(), ProcessTabId, ProcessViewProps, TabDefinition, BASE_PROPS, ApprovalsTabRequest, LinkedAtaItem (+12 more)

### Community 94 - "pg_temp.act_as"
Cohesion: 0.12
Nodes (15): idx_material_order_items_material, idx_material_order_items_order, idx_material_orders_council, idx_material_orders_created_at, idx_material_orders_requested_by, idx_material_orders_status, public.material_order_items, public.material_orders (+7 more)

### Community 95 - "formalizations/actions.ts"
Cohesion: 0.31
Nodes (8): Task 4: Card de Formalização no Processo e Cálculo de Economia em Tempo Real, Escopo e confiança, UX-16 — Baseline de testes e tipagem, assertInstrumentsLinked(), parseMoney(), rejectFormalizationAction(), submitFormalizationFormAction(), mockRunAction

### Community 96 - "@playwright/test"
Cohesion: 0.07
Nodes (21): evidence, routes, sanitizeText(), sanitizeUrl(), destinations, @playwright/test@^1.65.1, envFiles, envNames (+13 more)

### Community 97 - "cnpj.ts"
Cohesion: 0.30
Nodes (8): checkDigit(), formatCnpj(), isValidCnpj(), onlyDigits(), SupplierRepository, createSupplierSchema, supplierFields, updateSupplierSchema

### Community 98 - "purchases/service.ts"
Cohesion: 0.10
Nodes (27): Props, PurchaseRequest, PurchaseRequestEvent, RequestStatus, ReceiptItemResult, ReceiptItemState, ReceiptLine, ReceiptOutcome (+19 more)

### Community 99 - "groq.ts"
Cohesion: 0.32
Nodes (9): briefingUsesOnlyKnownNumbers(), collectModelText(), generateModuleBriefing(), generateOperationalBriefing(), isGroqConfigured(), timedGeneration(), generateModuleInsight(), ModuleFact (+1 more)

### Community 100 - "concorrencia.sh"
Cohesion: 0.60
Nodes (4): PATH, reserve_client(), send_entry(), concorrencia.sh script

### Community 110 - "Fase 1 — Descoberta e Arquitetura (fonte da verdade)"
Cohesion: 0.17
Nodes (11): 10. Riscos, 1. Regras confirmadas (imutáveis sem decisão do usuário), 2. Decisões pendentes (bloqueios reais), 3. Hipóteses técnicas (documentadas), 4. Mapa de arquitetura, 5. Modelo relacional (núcleo, refinado), 6. Matriz de permissões (resumo), 7. Máquinas de estado (+3 more)

### Community 111 - "Global Constraints"
Cohesion: 0.25
Nodes (7): Global Constraints, Plano de Implementação: Onda 1 — Estoque Bloqueado, Formalização, Economia e Usabilidade, Task 2: Provisionamento Automático de Estoque Bloqueado pela Solicitação, Task 5: Fila de Veredito de Warley no Dashboard e Destaque de Economia no Portal do Gestor, Task 6: Segmentação de Estoque (Bloqueado, Pronto para Uso, Utilizado, % Liberado), Task 7: Ajustes Imediatos de Usabilidade (Botão Voltar, Visibilidade de Nova Solicitação e Termo Órgão), Task 8: Consolidação, Validação Geral e Empacotamento de Migrações

### Community 112 - "atas/service.ts"
Cohesion: 0.10
Nodes (27): AtaBalance, CommitmentEvent, CommitmentEventType, CommitRequest, computeAtaBalance(), CouncilAllocation, validateAllocations(), validateCommitment() (+19 more)

### Community 113 - "retention-forms.tsx"
Cohesion: 0.16
Nodes (16): OrderQueue(), handleApprove(), handleConfirmReject(), MaterialOrderForm(), handleSubmit(), resetForm(), approveMaterialOrderAction(), cancelMaterialOrderAction() (+8 more)

### Community 114 - "Documento de Design Técnico: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria"
Cohesion: 0.13
Nodes (14): 1. Contexto e Objetivos, 2.1 Modelo de Dados (Supabase Migration), 2.2 Regras de Negócio e Domínio de Estoque, 2.3 Interfaces de Usuário para Pedidos, 2. Subsistema 1: Pedidos de Materiais (`material_orders`), 3.1 Encerramento de Processo com Documentação Parcial, 3.2 Recebimento de Materiais com Saldo Pendente, 3. Subsistema 2: Justificativas para Conclusão Incompleta (< 100%) (+6 more)

### Community 115 - "Documento de Design Técnico: Redesign Visual e Arquitetura em Abas da Página de Processos"
Cohesion: 0.18
Nodes (10): 1. Contexto e Diagnóstico dos Problemas Atuais, 2. Objetivos do Redesign, 3.1 Cabeçalho & Régua de 4 Métricas (`ProcessHeader`), 3.2 Aba 1: `📁 Documentação (7+N)` (`ProcessDocumentationTab`), 3.3 Aba 2: `🤝 Contratação, Atas & Economia` (`ProcessContractingTab`), 3.4 Aba 3: `⚙️ Governança & Histórico` (`ProcessGovernanceTab`), 3. Arquitetura da Solução e Componentes, 4. Garantia de Compatibilidade e Invariantes (+2 more)

### Community 116 - "Global Constraints"
Cohesion: 0.20
Nodes (9): Global Constraints, Redesign Visual da Página de Processos — Plano de Implementação, Task 1: Componente de Topo Executivo e Régua de Métricas (`ProcessHeader`), Task 2: Linha Compacta de Documento (`CompactDocumentRow`), Task 3: Aba 1 — Pasta Documental (`DocumentationTab`), Task 4: Ajustar Alinhamento do Formulário em `FormalizationCard` e Criar Aba 2 (`ContractingTab`), Task 5: Aba 3 — Governança e Histórico (`GovernanceTab`), Task 6: Orquestração da Página Principal com Tabs (`/processos/[id]/page.tsx`) (+1 more)

### Community 117 - "Plano de testes e validação UX"
Cohesion: 0.20
Nodes (9): Camadas e evidência, E2E e navegação, Estado da execução, Estados e segurança, Gate de baseline técnica, Integridade backend prioritária, Matriz navegador e acessibilidade, Plano de testes e validação UX (+1 more)

### Community 118 - "dashboard-query.ts"
Cohesion: 0.29
Nodes (7): DashboardFiltersProps, DASHBOARD_FOCUS, DashboardFocus, first(), focusSchema, parseDashboardQuery(), uuid

### Community 119 - "briefing-card.tsx"
Cohesion: 0.46
Nodes (5): BriefingCard(), BriefingFallback(), BriefingFacts, BriefingInsight, generateBriefing()

### Community 120 - "pdf/route.ts"
Cohesion: 0.47
Nodes (7): branding(), download(), GET(), calculateSavings(), demoCouncilIds(), hasOperationalData(), savingsForExport()

### Community 121 - "Execução local, deploy e backups"
Cohesion: 0.25
Nodes (7): Aplicar o banco (migrations 0001–0007 + seed + bucket), Backups, Deploy (Vercel + Supabase), Execução local, deploy e backups, Local sem Docker (validação do SQL), Primeiro acesso (cadastro somente por convite, P7), Projeto Supabase e variáveis (estado real)

### Community 122 - "meeting-ai/route.ts"
Cohesion: 0.14
Nodes (18): draftSchema, GET(), maxDuration, getUrl(), AUDIO_TYPES, MeetingMediaPanel(), openSavedAudio(), saveAudio() (+10 more)

### Community 123 - "retention-forms.tsx"
Cohesion: 0.57
Nodes (5): Option, authorizeDisposalFormAction(), done(), placeHoldFormAction(), releaseHoldFormAction()

### Community 124 - "whatsapp.ts"
Cohesion: 0.53
Nodes (4): formatWhatsapp(), onlyDigits(), parseWhatsapp(), WhatsappParse

### Community 125 - "sidebar-nav.tsx"
Cohesion: 0.44
Nodes (9): NavItem, CollapsedGroup(), ExpandedGroup(), ExpandedHome(), isItemActive(), matchesPath(), resolveInitialOpen(), SidebarNav() (+1 more)

### Community 126 - "Validação realmente executada"
Cohesion: 0.29
Nodes (6): 1. Projeto Supabase real (`wdefwnmqcdomupdiorbo`) — NÃO foi alterado, 2. Postgres 16 local (descartável) com stub do Supabase, 3. Aplicação, 4. Limitações resolvidas nesta rodada, Bugs encontrados pelos testes e corrigidos, Validação realmente executada

### Community 128 - "Global Constraints"
Cohesion: 0.25
Nodes (7): Global Constraints, Plano de Implementação: Vínculo Solicitação-Processo e Painel Rápido de Anexagem, Task 1: Migração SQL e Suporte a `process_id` nos Repositórios, Task 3: Orquestração na Criação de Solicitação (`createProcess`), Task 4: Formulário de Nova Solicitação e Server Action, Task 5: Card de Destaque do Processo Vinculado em `/solicitacoes/[id]`, Task 7: Verificação Geral e Execução da Migração no Supabase

### Community 129 - "Checklist de execução"
Cohesion: 0.29
Nodes (6): Checklist de execução, Checklist UX-27 — hierarquia do dashboard por perfil, Portões, Preparação executada, Regressão e critérios transversais, Verificações por rota

### Community 130 - "Execução dos blocos 1 e 2"
Cohesion: 0.29
Nodes (6): Decisões adicionais dos blocos 1 e 2, Decisões pendentes do bloco 3, Estado por ID, Execução dos blocos 1 e 2, Restrições e resultados de navegador, Verificações após correções

### Community 131 - "4. Fluxos de acesso rápido"
Cohesion: 0.40
Nodes (5): 4. Fluxos de acesso rápido, Estoque e materiais, Processos, Solicitações de compra, Visão consolidada

### Community 133 - "Pendências e limitações conhecidas"
Cohesion: 0.33
Nodes (5): Decisões do usuário ainda abertas, Limitações de projeto, O que depende do usuário, Pendências e limitações conhecidas, Validação (ver `07-validacao-executada.md`)

### Community 134 - "notification-destination.ts"
Cohesion: 0.36
Nodes (7): Lookup, notificationDestination(), NotificationReference, notificationResourceKey(), resolveNotificationDestinations(), ata, contract

### Community 135 - "Relatório de alterações recentes"
Cohesion: 0.33
Nodes (5): Alterações locais ainda não commitadas, Confirmado em commits, Evidências e limite de autoria, Relatório de alterações recentes, Validação comprovada

### Community 136 - "Plano de testes"
Cohesion: 0.40
Nodes (4): Ainda faltam, Automatizados (rodam sem banco): `npm run typecheck && npm test && npm run lint && npm run build`, Plano de testes, SQL/RLS/concorrência (executados em Postgres 16 local com stub do Supabase)

### Community 137 - "Graphify neste repositório"
Cohesion: 0.40
Nodes (4): Atualizar após mudanças de código, Consultar antes de abrir muitos arquivos, Graphify neste repositório, Preparar no Windows

### Community 138 - "E2E"
Cohesion: 0.40
Nodes (4): E2E, Escopo e limites, Fixture de callback e configuração, Resultados estabilizados

### Community 139 - "SupabaseMeetingRepository"
Cohesion: 0.18
Nodes (9): Checklist antes de autorizar publicação, Compatibilidade e ordem de migrations, Conferência no Dashboard, Controle de versão, Evidências do ensaio antes da autorização, Execuções e correções, Funcionamento local, Matriz para reconciliar com produção (+1 more)

### Community 140 - "Avisos de vencimento por e-mail"
Cohesion: 0.50
Nodes (3): Avisos de vencimento por e-mail, Configuração, Entrega e limites

### Community 141 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 142 - "Documento de Design Técnico: Onda 3 — Documentos Adicionais nos Processos, Centralização da Navegação e UI de Reuniões"
Cohesion: 0.15
Nodes (12): 1. Contexto e Objetivos, 2.1 Modelo de Dados e Banco (Supabase Migration), 2.2 Domínio de Processos e Cálculo de Progresso, 2.3 Interface do Usuário (UI), 2. Subsistema 1: Artefatos Adicionais nos Processos Administrativos, 3.1 Unificação dos Grupos de Navegação (`src/shared/lib/authz/navigation.ts`), 3. Subsistema 2: Centralização da Navegação e Nomenclatura Institucional, 4.1 KPIs e Indicadores no Topo de `/reunioes` (+4 more)

### Community 150 - "AuditRecorder"
Cohesion: 0.06
Nodes (16): Task 2: Geração Automática do Próximo Número de Processo (`nextSequence`), AuditRecorder, DocumentRepository, StoragePort, CouncilRepository, MembershipRepository, InMemoryCouncilRepository, InMemoryMembershipRepository (+8 more)

### Community 151 - "reports/service.ts"
Cohesion: 0.31
Nodes (8): LinkedProcessCardProps, StockLevelView, ProcessView, DashboardAttention, DashboardDeadline, DashboardSnapshot, ScopedData, SummaryFilter

### Community 152 - "plan-dossier-card.tsx"
Cohesion: 0.67
Nodes (3): Fact(), PlanDossierCard(), PlanDossier

### Community 153 - "processes.ts"
Cohesion: 0.08
Nodes (35): AttachmentForProgress, Attachment, attachmentIdSchema, prepareUploadSchema, uploadDocumentSchema, CLEANUP_WAIT_DAYS, CleanupDecision, CleanupInput (+27 more)

### Community 157 - "Arquitetura (estado atual da implementação)"
Cohesion: 0.29
Nodes (6): Arquitetura (estado atual da implementação), Banco: privilégios e schema `private`, Concorrência e atomicidade, Jobs (Vercel Cron), Sessão e autenticação, Visão geral

### Community 161 - "atas.ts"
Cohesion: 0.19
Nodes (7): AtaStatus, AtaRow, SupabaseAtaRepository, toAta(), toCommitment(), toPayload(), DbResponse

### Community 180 - "processes.ts"
Cohesion: 0.18
Nodes (7): snapshotToJson(), SupabaseDocumentRepository, SupabaseProcessRepository, toAttachment(), toProcess(), toProcessChanges(), toIsoOrNull()

### Community 181 - "loadProcessDocumentsAction"
Cohesion: 0.25
Nodes (7): Global Constraints, Plano de Implementação: Onda 3 — Documentos Adicionais nos Processos, Centralização da Navegação e UI de Reuniões, Task 1: Migração SQL e Modelo de Domínio para Artefatos Adicionais (`OUTRO`), Task 2: Interface de Artefatos Adicionais no Drawer e na Página do Processo, Task 3: Centralização do Módulo Acompanhamento na Navegação Lateral, Task 4: Modernização de UI/UX do Módulo de Reuniões, Task 5: Consolidação Geral, `db:bundle`, `db:check`, Testes 100% e Build

### Community 197 - "identity/actions.ts"
Cohesion: 0.15
Nodes (12): credentialsSchema, emailSchema, homeForCurrentUser(), newPasswordSchema, requestPasswordRecoveryAction(), signInAction(), signOutAction(), updatePasswordAction() (+4 more)

## Knowledge Gaps
- **1 isolated node(s):** `PATH`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1008 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **33 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ok()` connect `can` to `service-support.ts`, `orders/schemas.ts`, `detailed.ts`, `vitest`, `InMemoryAtaRepository`, `inventory/service.ts`, `dashboard/page.tsx`, `notifications/service.ts`, `relatorios/page.tsx`, `compact-document-row.tsx`, `service-support.ts`, `AuditRecorder`, `action-runner.ts`, `reports/service.ts`, `db.ts`, `react`, `fail`, `atas.ts`, `Result`, `Button`, `service-support.ts`, `processes.ts`, `file-upload.tsx`, `appointment-actions.ts`, `identity.ts`, `formatCurrency`, `solicitacoes/[id]/page.tsx`, `identity/actions.ts`, `Actor`, `ActionForm`, `adapters/purchases.ts`, `time.ts`, `formalizations/actions.ts`, `cnpj.ts`, `purchases/service.ts`, `groq.ts`, `atas/service.ts`, `meeting-ai/route.ts`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **What connects `PATH` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `service-support.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Why does `next` connect `react` to `atas/actions.ts`, `dashboard/page.tsx`, `relatorios/page.tsx`, `compact-document-row.tsx`, `package.json`, `action-runner.ts`, `council-picker.tsx`, `new-contract-form.tsx`, `(app)/processos/[id]/page.tsx`, `Button`, `processes/actions.ts`, `flow-guide.tsx`, `react`, `contracts/extract-pdf/route.ts`, `log`, `appointment-actions.ts`, `getSession`, `analysis.ts`, `formatCurrency`, `solicitacoes/[id]/page.tsx`, `toast-store.ts`, `identity/actions.ts`, `runAction`, `callback-server.mjs`, `ActionForm`, `time.ts`, `process-view.tsx`, `formalizations/actions.ts`, `groq.ts`, `retention-forms.tsx`, `meeting-ai/route.ts`, `retention-forms.tsx`, `sidebar-nav.tsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `container.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.138763197586727 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `service-support.ts`, `container.ts`, `orders/schemas.ts`, `detailed.ts`, `notification-destination.ts`, `InMemoryAtaRepository`, `inventory/service.ts`, `dashboard/page.tsx`, `can`, `notifications/service.ts`, `relatorios/page.tsx`, `compact-document-row.tsx`, `package.json`, `request-facets.ts`, `service-support.ts`, `processes.ts`, `plan-calendar.ts`, `navigation.ts`, `documentation-tab.tsx`, `new-contract-form.tsx`, `react`, `pdf.ts`, `Button`, `processes/actions.ts`, `atas/extract-pdf/route.ts`, `briefing.ts`, `extract-request/route.ts`, `react`, `product-field.tsx`, `formalization.ts`, `contracts/extract-pdf/route.ts`, `file-upload.tsx`, `request-template.ts`, `log`, `parseCurrencyInput`, `appointment-actions.ts`, `analysis.ts`, `formatCurrency`, `solicitacoes/[id]/page.tsx`, `callback-server.mjs`, `process-history.ts`, `react-dom`, `ActionForm`, `import-pca-crcpi-2027.mjs`, `calendar-report.ts`, `diffInDays`, `time.ts`, `process-view.tsx`, `formalizations/actions.ts`, `cnpj.ts`, `purchases/service.ts`, `groq.ts`, `atas/service.ts`, `retention-forms.tsx`, `briefing-card.tsx`, `pdf/route.ts`, `meeting-ai/route.ts`, `whatsapp.ts`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `orders/schemas.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11605937921727395 - nodes in this community are weakly interconnected._