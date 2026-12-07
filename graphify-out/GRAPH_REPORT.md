# Graph Report - Warleysales  (2026-12-07)

## Corpus Check
- 630 files · ~309,624 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 2, .css 2, .example 1)

## Summary
- 3881 nodes · 13441 edges · 170 communities (141 shown, 29 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 463 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2c968345`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- dashboard/page.tsx
- meetings/service.ts
- memory-repositories.ts
- public.receive_purchase_request
- container.ts
- process-view.tsx
- atas/service.ts
- vitest
- inventory/service.ts
- pdf-charts.ts
- MaterialOrder
- InventoryService
- anon
- pdf.ts
- Tarefas
- NotificationRepository
- PurchaseRequest
- public.receive_purchase_request
- inventory/repository.ts
- compact-document-row.tsx
- package.json
- simple-table.tsx
- price-research-form.tsx
- Button
- formatCurrency
- unwrap
- ok
- fields.tsx
- process-attachment-sheet.tsx
- request-facets.ts
- flow-next-step.ts
- loadScreen
- public.profiles
- fail
- Screen
- public.correct_purchase_request
- result.ts
- navigation.ts
- groq.ts
- LoadingState
- PageHeader
- db.ts
- suppliers/service.ts
- Result
- public.record_meeting_evidence
- extract-request/route.ts
- detailed.ts
- runAction
- apply_all.sql
- audit/service.ts
- check-supabase.mjs
- identity.ts
- AdministrativeProcess
- data-table-logic.ts
- formalization.ts
- request-template.ts
- handler.ts
- calendario/page.tsx
- auth-stage.tsx
- formalizations/actions.ts
- repositories.ts
- components.json
- file-upload.tsx
- Auditoria de desempenho do Warley
- RetentionRepository
- can
- cnpj.ts
- compilerOptions
- toast-store.ts
- MaterialOrder
- compilerOptions
- callback-server.mjs
- process-history.ts
- Design Spec: Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel"
- db.ts
- contracts/actions.ts
- solicitacoes/[id]/page.tsx
- ActionForm
- 20261102000001_identity.sql
- import-pca-crcpi-2027.mjs
- public.schedule_calendar_follow_up
- validity.ts
- PDFReport
- movement-form.tsx
- analysis.ts
- scripts
- Especificação de Design: Vínculo Solicitação-Processo e Painel Rápido de Anexagem
- lucide-react
- 2. Requisitos e Casos de Uso
- Arquitetura proposta
- Proposta de experiência simplificada
- new-ata-form.tsx
- time.ts
- documents/schemas.ts
- 20261110000003_material_orders.sql
- appointment-actions.ts
- council-workspace.tsx
- adapters/purchases.ts
- import-pca-cref15-2027.mjs
- Documento de Design Técnico: Onda 3 — Documentos Adicionais nos Processos, Centralização da Navegação e UI de Reuniões
- concorrencia.sh
- bundle-migrations.sh script
- vercel.json
- Fase 1 — Descoberta e Arquitetura (fonte da verdade)
- Global Constraints
- seed-demo.mjs
- identity/actions.ts
- Documento de Design Técnico: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria
- Documento de Design Técnico: Redesign Visual e Arquitetura em Abas da Página de Processos
- Global Constraints
- Plano de testes e validação UX
- identity/service.ts
- flow-guide.tsx
- formatDateOnly
- Execução local, deploy e backups
- media-actions.ts
- process-actions.tsx
- notifications/service.ts
- getSession
- Validação realmente executada
- process-attachment-sheet.tsx
- Global Constraints
- Checklist de execução
- Execução dos blocos 1 e 2
- email-delivery.ts
- Pendências e limitações conhecidas
- react
- Relatório de alterações recentes
- Plano de testes
- Graphify neste repositório
- E2E
- SupabaseMeetingRepository
- Avisos de vencimento por e-mail
- README.md
- processes.test.ts
- AGENTS.md
- Relatórios em PDF
- 12-orgaos-e-empresas.md
- 02-permissoes.md
- 09-reunioes-audio.md
- 10-cadastro-contrato-pdf.md
- SupabaseContractRepository
- notification-destination.ts
- InMemoryNotificationRepository
- process-flow-banner.tsx
- ProcessFormalization
- relatorios/page.tsx
- council-detail-page.tsx
- next
- cleanup-eligibility.ts
- hold-rows.ts
- policy.test.ts

## God Nodes (most connected - your core abstractions)
1. `ok()` - 301 edges
2. `fail()` - 233 edges
3. `Result` - 207 edges
4. `Actor` - 138 edges
5. `vitest` - 121 edges
6. `next` - 120 edges
7. `react` - 100 edges
8. `can()` - 89 edges
9. `runAction()` - 87 edges
10. `unwrap()` - 80 edges

## Surprising Connections (you probably didn't know these)
- `Task 3: Orquestração na Criação de Solicitação (`createProcess`)` --references--> `ProcessService`  [INFERRED]
  docs/superpowers/plans/2026-11-10-solicitacao-processo-anexagem.md → src/modules/processes/service.ts
- `Task 2: Provisionamento Automático de Estoque Bloqueado pela Solicitação` --references--> `InventoryService`  [INFERRED]
  docs/superpowers/plans/2026-11-10-onda1-estoque-formalizacao-economia.md → src/modules/inventory/service.ts
- `Task 6: Segmentação de Estoque (Bloqueado, Pronto para Uso, Utilizado, % Liberado)` --references--> `InventoryService`  [INFERRED]
  docs/superpowers/plans/2026-11-10-onda1-estoque-formalizacao-economia.md → src/modules/inventory/service.ts
- `Task 5: Trilha de Auditoria Multidimensional (Filtros Avançados no Serviço e Adapters)` --references--> `AuditFilter`  [INFERRED]
  docs/superpowers/plans/2026-11-10-onda2-pedidos-justificativas-auditoria.md → src/modules/audit/schemas.ts
- `Task 2: Redesign Executivo do Briefing de IA (`BriefingCard`)` --references--> `BriefingFacts`  [INFERRED]
  docs/superpowers/plans/2026-11-11-redesign-visao-geral-e-meu-painel.md → src/modules/insights/briefing.ts

## Import Cycles
- None detected.

## Communities (170 total, 29 thin omitted)

### Community 0 - "dashboard/page.tsx"
Cohesion: 0.07
Nodes (47): Task 3: Reestruturação da Visão Geral em 4 KPIs Mestres e Grid 2 Colunas Balanceadas, DashboardFilters(), DashboardFiltersProps, FOCUS_OPTIONS, hrefFor(), BigStat(), ChartCard(), HomeOverview() (+39 more)

### Community 1 - "meetings/service.ts"
Cohesion: 0.11
Nodes (22): changeMeetingStatus(), MEETING_TRANSITIONS, MeetingStatus, MeetingRepository, ActionItem, actionItemSchema, changeMeetingStatusSchema, Meeting (+14 more)

### Community 2 - "memory-repositories.ts"
Cohesion: 0.06
Nodes (5): InMemoryContractRepository, FailingRepository, InMemoryMeetingRepository, MeetingDetails, MemoryTable

### Community 3 - "public.receive_purchase_request"
Cohesion: 0.06
Nodes (26): public.save_purchase_request(), idx_purchase_request_events_actor_id, idx_purchase_request_items_ata_item_id, idx_purchase_request_items_material_id, idx_purchase_requests_created_by, private.next_request_event_position(), public.cancel_purchase_request(), idx_purchase_requests_process_id (+18 more)

### Community 4 - "container.ts"
Cohesion: 0.14
Nodes (21): Contratos de serviço, 3.2. Serviços e Ações, AtaService, ContractService, FormalizationService, CouncilService, MembershipService, NotificationService (+13 more)

### Community 5 - "process-view.tsx"
Cohesion: 0.10
Nodes (30): ProcessHeader(), ProcessHeaderProps, BASE_PROPS, PROCESS_TAB_IDS, processTabFromSearch(), ProcessTabId, ProcessView(), handleTabKeyDown() (+22 more)

### Community 6 - "atas/service.ts"
Cohesion: 0.18
Nodes (15): CouncilAllocation, AtaValidityStatus, ataIdSchema, AtaItem, AtaStatus, createAtaSchema, linkAtaProcessSchema, setAllocationsSchema (+7 more)

### Community 7 - "vitest"
Cohesion: 0.08
Nodes (38): vitest, loadLookupsMock, loadScreenMock, loadScreenMock, loadLookupsMock, loadScreenMock, { loadScreenMock, loadLookupsMock }, activeAta() (+30 more)

### Community 8 - "inventory/service.ts"
Cohesion: 0.09
Nodes (41): CommitmentEventType, CommitRequest, computeAtaBalance(), validateAllocations(), validateCommitment(), none, classifyStockLevel(), CRITICAL_RATIO (+33 more)

### Community 9 - "pdf-charts.ts"
Cohesion: 0.11
Nodes (46): GET(), buildChartsForDetailedReport(), buildFallbackExecutiveInsights(), countByColumn(), formatMoneyShort(), HUMAN_LABELS, humanizeIndicatorLabel(), humanizeReportCell() (+38 more)

### Community 10 - "MaterialOrder"
Cohesion: 0.08
Nodes (22): MaterialOrderDialogProps, MaterialOrderFormProps, MaterialOrderFilter, MaterialOrderRepository, InMemoryMaterialOrderRepository, ApproveMaterialOrderInput, approveMaterialOrderSchema, CancelMaterialOrderInput (+14 more)

### Community 11 - "InventoryService"
Cohesion: 0.11
Nodes (39): Task 3: Serviço de Formalização e Veredito de Warley (`FormalizationService`), InMemoryAtaRepository, setup(), InMemoryAuditRepository, AuditService, setup(), declared(), PDF (+31 more)

### Community 12 - "anon"
Cohesion: 0.06
Nodes (35): contract_receipt_line_integrity, private.business_error(), private.check_contract_ata_process(), private.check_contract_receipt_line(), public.append_commitment_event(), public.apply_stock_mutation(), public.approve_purchase_request(), public.ata_items (+27 more)

### Community 13 - "pdf.ts"
Cohesion: 0.15
Nodes (20): pdf-lib@^1.17.1, pdf-lib, ChartColor, ChartDatum, CONTENT_WIDTH, LETTERHEAD_CONTENT_BOTTOM, LETTERHEAD_CONTENT_TOP, MARGIN (+12 more)

### Community 14 - "Tarefas"
Cohesion: 0.06
Nodes (32): Ordem e checkpoints, Regras, Roadmap de implementação, Tarefas, UX-01 — Verificar isolamento E2E existente, UX-02 — Tornar compra/recebimento íntegros, UX-03 — Verificar policy e guards por serviço, UX-04 — Corrigir ajuste e linhas de solicitação (+24 more)

### Community 15 - "NotificationRepository"
Cohesion: 0.19
Nodes (6): AlertEntityType, AlertMilestone, NotificationRepository, AppNotification, ExpiringItem, NotificationRow

### Community 16 - "PurchaseRequest"
Cohesion: 0.11
Nodes (17): Props, PurchaseRequest, PurchaseRequestEvent, RequestStatus, ReceiptItemResult, ReceiptItemState, ReceiptLine, ReceiptOutcome (+9 more)

### Community 17 - "public.receive_purchase_request"
Cohesion: 0.04
Nodes (50): public.append_commitment_event(), public.apply_stock_mutation(), public.save_ata(), public.save_contract(), public.save_transfer(), trg_ata_commitments_immutable, trg_ata_extensions_immutable, trg_contract_amendments_immutable (+42 more)

### Community 18 - "inventory/repository.ts"
Cohesion: 0.12
Nodes (10): StockBalance, InventoryRepository, keyOf(), StockKey, StockMutation, StockRow, StockState, Material (+2 more)

### Community 19 - "compact-document-row.tsx"
Cohesion: 0.09
Nodes (47): Task 2: Interface de Artefatos Adicionais no Drawer e na Página do Processo, Task 6: Painel Lateral (*Sheet*) de Anexagem Rápida em `/processos`, 4.3. Componente `ProcessAttachmentSheet` em `/processos`, ArchiveDocumentButton(), CompactDocumentFile, CompactDocumentRow(), handleDownload(), handleFileSelected() (+39 more)

### Community 20 - "package.json"
Cohesion: 0.06
Nodes (45): eslintConfig, dependencies, ai@^7.0.159, @ai-sdk/groq@^4.0.74, @base-ui/react@^1.9.0, cn@^0.5.2, gsap@^3.15.0, @gsap/react@^2.1.2 (+37 more)

### Community 21 - "simple-table.tsx"
Cohesion: 0.08
Nodes (44): ApprovalQueue(), ApprovalQueueProps, PendingApprovalItem, MaterialOrdersSection(), DICTS, MeetingsOverview(), PanelShell(), ProcessesOverview() (+36 more)

### Community 22 - "price-research-form.tsx"
Cohesion: 0.36
Nodes (7): buildInitialDrafts(), PriceResearchForm(), PriceResearchSummary(), DocumentationTabProps, PriceResearchItemInput, PriceResearchLine, sumPriceResearchLines()

### Community 23 - "Button"
Cohesion: 0.06
Nodes (43): class-variance-authority@^0.7.1, @base-ui/react, class-variance-authority, cn, react-dom, FormalizationQueue(), FormalizationQueueProps, INSTRUMENT_LABELS (+35 more)

### Community 24 - "formatCurrency"
Cohesion: 0.10
Nodes (34): AtaBalancePanel(), AtaBalanceRow, ContractAtaOption, NewContractForm(), Option, ProcessOption, SupplierOption, EntryFromProcessForm() (+26 more)

### Community 25 - "unwrap"
Cohesion: 0.10
Nodes (13): AttachmentForProgress, SupabaseNotificationRepository, snapshotToJson(), SupabaseDocumentRepository, SupabaseProcessRepository, toAttachment(), toProcess(), toProcessChanges() (+5 more)

### Community 26 - "ok"
Cohesion: 0.10
Nodes (7): 6. Estratégia de Testes, currentEndDate(), requestExtension(), context(), authorize(), readableCouncilIds(), ok()

### Community 27 - "fields.tsx"
Cohesion: 0.16
Nodes (18): CurrencyFixture(), AmendmentForm(), CorrectionForm(), Item, createRow(), MaterialSuggestion, NewRequestForm(), readDocument() (+10 more)

### Community 28 - "process-attachment-sheet.tsx"
Cohesion: 0.10
Nodes (25): ComponentShowcase(), fixtureOrder, props, rows, NavigationFixture(), MeetingDialog(), MeetingDialogProps, NotFound() (+17 more)

### Community 29 - "request-facets.ts"
Cohesion: 0.13
Nodes (23): Fact(), PlanDossierCard(), citedInstruments(), expiryFromText(), guardNatureza(), identifyPlanDate(), joinedNotes(), MONTH_NAME (+15 more)

### Community 30 - "flow-next-step.ts"
Cohesion: 0.25
Nodes (12): LinkedProcessCardProps, FormalizationStatus, buildSteps(), calendarHref(), FlowStepIndicator, FlowStepState, ProcessFlowInput, RequestFlowInput (+4 more)

### Community 31 - "loadScreen"
Cohesion: 0.18
Nodes (34): Content(), Content(), CouncilContent(), Content(), ContractsPage(), metadata, DeliveriesContent(), Content() (+26 more)

### Community 32 - "public.profiles"
Cohesion: 0.11
Nodes (33): public.administrative_processes, public.ata_allocations, public.ata_commitments, public.ata_extensions, public.ata_items, public.attachments, public.contract_amendments, public.contracts (+25 more)

### Community 33 - "fail"
Cohesion: 0.10
Nodes (10): PriceRegistrationAta, Attachment, isVisibleAttachment(), MeetingService, refreshCompletion(), guard(), Actor, fail() (+2 more)

### Community 34 - "Screen"
Cohesion: 0.16
Nodes (19): Content(), metadata, UsersPage(), AlertsPage(), Content(), metadata, Content(), metadata (+11 more)

### Community 35 - "public.correct_purchase_request"
Cohesion: 0.06
Nodes (25): trg_audit_logs_immutable, idx_administrative_processes_created_by, idx_audit_logs_actor_id, public.v_process_progress, notifications_pending_email_idx, public.record_notification_email_failure(), public.correct_purchase_request(), public.set_process_estimated_value() (+17 more)

### Community 36 - "result.ts"
Cohesion: 0.06
Nodes (53): Task 2: Geração Automática do Próximo Número de Processo (`nextSequence`), 6. Estratégia de Testes, AuditRecorder, ContractRepository, addAmendmentSchema, closeContractSchema, ContractAtaItem, linkContractProcessSchema (+45 more)

### Community 37 - "navigation.ts"
Cohesion: 0.15
Nodes (21): AuthenticatedShell(), UnreadAlertsBadge(), AppLayout(), AccessContext, ALL_ROLES, filterNavigation(), NAV_GROUPS, NAV_ITEMS (+13 more)

### Community 38 - "groq.ts"
Cohesion: 0.18
Nodes (19): BriefingCard(), BriefingFallback(), BRIEFING_SYSTEM_PROMPT, BriefingFacts, briefingSchema, briefingUsesOnlyKnownNumbers(), coerceBriefing(), extractJsonObjects() (+11 more)

### Community 39 - "LoadingState"
Cohesion: 0.11
Nodes (26): ACTION_LABEL, metadata, RetentionPage(), buildAtaBalanceRows(), AtaPage(), metadata, Content(), contractDraft() (+18 more)

### Community 40 - "PageHeader"
Cohesion: 0.16
Nodes (16): AdministrationPage(), Content(), LINKS, metadata, metadata, NewCouncilPage(), DeliveriesPage(), metadata (+8 more)

### Community 41 - "db.ts"
Cohesion: 0.24
Nodes (3): SupabaseAtaRepository, toCommitment(), toPayload()

### Community 42 - "suppliers/service.ts"
Cohesion: 0.17
Nodes (6): InMemorySupplierRepository, SupplierRepository, createSupplierSchema, Supplier, supplierFields, updateSupplierSchema

### Community 43 - "Result"
Cohesion: 0.10
Nodes (6): AtaBalance, CommitmentEvent, ataValidityStatus(), Contract, Council, Result

### Community 44 - "public.record_meeting_evidence"
Cohesion: 0.14
Nodes (16): public.save_meeting(), idx_meeting_action_items_meeting_id, idx_meeting_action_items_responsible_id, idx_meetings_created_by, idx_meetings_minutes_registered_by, keep_meeting_task_completion, private.keep_meeting_task_completion(), public.meeting_attendance (+8 more)

### Community 45 - "extract-request/route.ts"
Cohesion: 0.15
Nodes (16): mammoth@^1.13.0, xlsx@^0.18.5, mammoth, xlsx, POST(), detectRequestDocument(), extractRequestDocumentText(), extractSpreadsheetText() (+8 more)

### Community 46 - "detailed.ts"
Cohesion: 0.06
Nodes (65): first(), ReportCentral(), REPORT_ICONS, ReportCollaboratorOption, ReportCouncilOption, ReportDownloadGrid(), ReportDownloadGridProps, scopeBadgeForCard() (+57 more)

### Community 47 - "runAction"
Cohesion: 0.09
Nodes (39): ataStepFormAction(), createAtaFormAction(), linkAtaProcessFormAction(), optionalId(), processReturnPath(), readProcessItems(), setAllocationsFormAction(), toNumber() (+31 more)

### Community 48 - "apply_all.sql"
Cohesion: 0.03
Nodes (128): administrative_processes_responsible_id_idx, administrative_processes_responsible_membership, calendar_appointments_scope_date_idx, check_staff_membership, contract_ata_items_ata_item_id_idx, contract_ata_items_contract_id_idx, contract_ata_process_insert, contract_ata_process_update (+120 more)

### Community 49 - "audit/service.ts"
Cohesion: 0.18
Nodes (10): AuditRepository, parseDateRange(), AuditEntry, AuditFilter, AuditResult, NewAuditEntry, AuditRow, parseDateRange() (+2 more)

### Community 50 - "check-supabase.mjs"
Cohesion: 0.07
Nodes (21): evidence, routes, sanitizeText(), sanitizeUrl(), destinations, @playwright/test@^1.65.1, envFiles, envNames (+13 more)

### Community 51 - "identity.ts"
Cohesion: 0.08
Nodes (17): MembershipRecord, ProfileSummary, STAFF_CATEGORIES, STAFF_CATEGORY_LABELS, StaffCategory, MembershipDirectory, CouncilRow, MembershipRow (+9 more)

### Community 52 - "AdministrativeProcess"
Cohesion: 0.14
Nodes (5): 3.3. Repositório e Camada de Domínio, formatProcessNumber(), parseProcessNumber(), AdministrativeProcess, RetentionService

### Community 53 - "data-table-logic.ts"
Cohesion: 0.09
Nodes (42): columns, Kind, kinds, processRows, RouteFixture(), rows, titles, ProcessesTable() (+34 more)

### Community 54 - "formalization.ts"
Cohesion: 0.14
Nodes (20): branding(), download(), GET(), calculateSavings(), contractedItemSchema, formalizationStatuses, formalizationStatusSchema, HomologateFormalizationInput (+12 more)

### Community 55 - "request-template.ts"
Cohesion: 0.15
Nodes (20): GET(), ExtractedPurchaseRequest, buildRequestExcelTemplate(), buildRequestWordTemplate(), escapeXml(), htmlTablesToMatrices(), ITEM_ALIASES, matchAlias() (+12 more)

### Community 56 - "handler.ts"
Cohesion: 0.08
Nodes (28): GET, GET, GET(), membershipSchema, provisionCouncilAccess(), schema, countUnreadAlerts, EntityCouncilRow (+20 more)

### Community 57 - "calendario/page.tsx"
Cohesion: 0.15
Nodes (16): CalendarOrgFilter(), CalendarOrgFilterProps, hrefFor(), CalendarReportPanel(), CalendarReportPanelProps, AppointmentRow, CalendarioPage(), Content() (+8 more)

### Community 58 - "auth-stage.tsx"
Cohesion: 0.12
Nodes (17): AuthLayout(), FieldShell(), LoginForm(), LoginPage(), metadata, metadata, RecoveryPage(), RecoveryForm() (+9 more)

### Community 59 - "formalizations/actions.ts"
Cohesion: 0.16
Nodes (16): Global Constraints, Plano de Implementação: Onda 1 — Estoque Bloqueado, Formalização, Economia e Usabilidade, Task 1: Migração SQL e Entidades de Domínio (Formalizações e Estoque Bloqueado), Task 2: Provisionamento Automático de Estoque Bloqueado pela Solicitação, Task 4: Card de Formalização no Processo e Cálculo de Economia em Tempo Real, Task 5: Fila de Veredito de Warley no Dashboard e Destaque de Economia no Portal do Gestor, Task 6: Segmentação de Estoque (Bloqueado, Pronto para Uso, Utilizado, % Liberado), Task 7: Ajustes Imediatos de Usabilidade (Botão Voltar, Visibilidade de Nova Solicitação e Termo Órgão) (+8 more)

### Community 60 - "repositories.ts"
Cohesion: 0.11
Nodes (4): SupabaseInventoryRepository, SupabaseStorage, SupabaseSupplierRepository, createSupabaseRepositories()

### Community 61 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 62 - "file-upload.tsx"
Cohesion: 0.21
Nodes (11): sanitizeFileName(), SIGNATURES, startsWith(), pdf, ValidatedFile, validateUpload(), ALLOWED_EXTENSIONS_LABEL, ALLOWED_FILE_TYPES (+3 more)

### Community 63 - "Auditoria de desempenho do Warley"
Cohesion: 0.18
Nodes (10): Arquitetura e caminho dos dados, Auditoria de desempenho do Warley, Diagnóstico executivo, Frontend, API e banco, Gargalos priorizados, IA, Implementação posterior à auditoria, Matriz de regressão (+2 more)

### Community 64 - "RetentionRepository"
Cohesion: 0.17
Nodes (6): InMemoryRetentionRepository, RetentionRepository, CleanupRun, RetentionAuthorization, RetentionHold, HoldRow

### Community 65 - "can"
Cohesion: 0.14
Nodes (28): zod, submit(), meetingReviewAction(), saveProcessContractingMode(), saveProcessEstimatedValue(), documentExceptionAction(), lineSchema, saveProcessPriceResearch() (+20 more)

### Community 66 - "cnpj.ts"
Cohesion: 0.73
Nodes (4): checkDigit(), formatCnpj(), isValidCnpj(), onlyDigits()

### Community 67 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 68 - "toast-store.ts"
Cohesion: 0.16
Nodes (15): geistMono, jakarta, metadata, RootLayout(), dismissToast(), emit(), EMPTY, listeners (+7 more)

### Community 69 - "MaterialOrder"
Cohesion: 0.09
Nodes (25): Global Constraints, Plano de Implementação: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria, Task 1: Migração SQL e Modelo de Domínio de Pedidos de Materiais (`material_orders`), Task 2: Serviços de Domínio e Repositórios de Pedidos de Materiais, Task 3: Server Actions e Interfaces de Pedidos no Portal do Órgão e Fila de Warley, Task 4: Justificativa Obrigatória para Encerramento Incompleto (< 100%), Task 5: Trilha de Auditoria Multidimensional (Filtros Avançados no Serviço e Adapters), Task 6: Reformulação da Página de Relatórios e Tela de Auditoria com Abas e Filtros (+17 more)

### Community 70 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 71 - "callback-server.mjs"
Cohesion: 0.12
Nodes (10): nextConfig, repoRoot, app, auth, authState, build, handle, require (+2 more)

### Community 72 - "process-history.ts"
Cohesion: 0.31
Nodes (8): buildProcessHistory(), DOCUMENT_LABEL, documentPlacementDates(), documentTypeLabel(), ProcessHistoryInput, REQUEST_EVENT_TITLE, toIso(), ALL_DOCUMENT_TYPES

### Community 73 - "Design Spec: Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel""
Cohesion: 0.11
Nodes (17): 1. Contexto e Problema, 2. Objetivos e Não-Objetivos, 3.1. Topo & Briefing Executivo de IA, 3.2. Régua de Métricas Estratégicas (4 KPIs Mestres), 3.3. Grid Balanceado em 2 Colunas (50 / 50), 3.4. Rodapé Limpo, 3. Especificação Detalhada da Página "Visão Geral" (`/dashboard`), 4.1. Topo & Barra de Atalhos Rápidos (+9 more)

### Community 74 - "db.ts"
Cohesion: 0.11
Nodes (27): @supabase/supabase-js, CommitmentRow, toAta(), ContractRow, FormalizationRow, BalanceRow, MaterialRow, toMovement() (+19 more)

### Community 75 - "contracts/actions.ts"
Cohesion: 0.26
Nodes (10): addAmendmentFormAction(), closeContractFormAction(), createContractFormAction(), linkContractProcessFormAction(), optionalNumber(), optionalText(), processReturnPath(), calculateContractAtaValue() (+2 more)

### Community 76 - "solicitacoes/[id]/page.tsx"
Cohesion: 0.27
Nodes (16): buildStockEntrySources(), RECEIVABLE, StockEntryItem, Content(), metadata, RequestPage(), assertContractAllowsReceive(), assertReceiveLinesWithinContract() (+8 more)

### Community 77 - "ActionForm"
Cohesion: 0.09
Nodes (50): Option, RetentionForms(), MembershipForms(), Option, ProvisionCouncilForm(), StaffCategoryForm(), MarkReadForm(), Content() (+42 more)

### Community 78 - "20261102000001_identity.sql"
Cohesion: 0.36
Nodes (12): on_auth_user_created, private.has_council_access(), private.has_council_role(), private.is_central_admin(), public.audit_logs, public.council_memberships, public.councils, public.handle_new_user() (+4 more)

### Community 79 - "import-pca-crcpi-2027.mjs"
Cohesion: 0.19
Nodes (18): assertOk(), buildNote(), cleanText(), contractingForm(), groupLabel(), loadEnv(), main(), moneyBr() (+10 more)

### Community 80 - "public.schedule_calendar_follow_up"
Cohesion: 0.31
Nodes (4): calendar_appointments_root_idx, calendar_appointments_source_idx, calendar_appointments_source_root_unique, public.schedule_calendar_follow_up()

### Community 81 - "validity.ts"
Cohesion: 0.19
Nodes (15): ATA_INITIAL_YEARS, ATA_LEGAL_BASIS, ATA_MAX_EXTENSIONS, AtaExtension, ExtensionRequest, original, addAmendment(), AmendmentInput (+7 more)

### Community 83 - "movement-form.tsx"
Cohesion: 0.16
Nodes (17): StockEntrySource, isLedgerType(), LedgerType, Line, MovementForm(), MovementFormProps, newLine(), UI_MODES (+9 more)

### Community 84 - "analysis.ts"
Cohesion: 0.32
Nodes (9): ReportAnalysisPanel(), generateReportAnalysis(), analysisSchema, fallbackReportAnalysis(), operationalSources(), parseReportAnalysis(), ReportAnalysis, ReportSource (+1 more)

### Community 85 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, db:bundle, db:check, db:seed-demo, dev, e2e, lint (+3 more)

### Community 86 - "Especificação de Design: Vínculo Solicitação-Processo e Painel Rápido de Anexagem"
Cohesion: 0.13
Nodes (14): 1. Visão Geral e Contexto, 2. Requisitos e Casos de Uso, 3.1. Banco de Dados (PostgreSQL / Supabase), 3.2. Sequenciamento de Processos (`nextProcessNumber`), 3. Arquitetura e Modelo de Dados, 4.1. Formulário em `/solicitacoes/nova`, 4.2. Card em `/solicitacoes/[id]`, 4. Design de Interface (UI/UX) (+6 more)

### Community 87 - "lucide-react"
Cohesion: 0.16
Nodes (13): lucide-react, AtasPage(), metadata, Content(), metadata, ProcessesPage(), ProcessAttachmentSheet(), planExpiryFromNotes() (+5 more)

### Community 88 - "2. Requisitos e Casos de Uso"
Cohesion: 0.14
Nodes (13): 1. Visão Geral e Objetivos, 2. Requisitos e Casos de Uso, 3.1. Migração PostgreSQL / Supabase, 3. Modelo de Dados e Arquitetura, 4. Segurança, Permissões e Auditoria, 5. Estratégia de Testes, Especificação de Design: Onda 1 — Estoque Bloqueado, Formalização, Economia e Usabilidade, UC-01: Registro do Valor Estimado e Bloqueio de Estoque (+5 more)

### Community 89 - "Arquitetura proposta"
Cohesion: 0.13
Nodes (14): Arquitetura proposta, Ações e integridade, Consultas, atualização e performance, Estados explícitos, Estrutura lógica existente a preservar, Formulários e acessibilidade, Indicadores e domínios, Integrações e segurança operacional (+6 more)

### Community 90 - "Proposta de experiência simplificada"
Cohesion: 0.14
Nodes (13): Decisões pendentes e salvaguardas, Diagnóstico, Exemplos de tela, Fluxos atuais versus proposta, Início proposto, Menu proposto, Nomes recomendados, Objetivo e limites (+5 more)

### Community 91 - "new-ata-form.tsx"
Cohesion: 0.18
Nodes (11): AtaMaterialLine, AtaMaterialsValues(), buildDrafts(), parseMoney(), matchPdfItems(), NewAtaForm(), Option, ProcessOption (+3 more)

### Community 92 - "time.ts"
Cohesion: 0.10
Nodes (36): AgendaBoard(), dateLabel(), FormState, hours, monthLabel(), MonthPlan, Option, Person (+28 more)

### Community 93 - "documents/schemas.ts"
Cohesion: 0.16
Nodes (14): attachmentIdSchema, PreparedUpload, prepareUploadSchema, uploadDocumentSchema, ADDITIONAL_DOCUMENT_TYPE_CODES, ADDITIONAL_DOCUMENT_TYPES, AdditionalDocumentTypeCode, ALL_DOCUMENT_TYPE_CODES (+6 more)

### Community 94 - "20261110000003_material_orders.sql"
Cohesion: 0.42
Nodes (8): idx_material_order_items_material, idx_material_order_items_order, idx_material_orders_council, idx_material_orders_created_at, idx_material_orders_requested_by, idx_material_orders_status, public.material_order_items, public.material_orders

### Community 95 - "appointment-actions.ts"
Cohesion: 0.08
Nodes (27): Conclusões classificadas e prioridade revisada, Diagnóstico validado de UX, Escopo e confiança, Fase 0 — capacidade e resultados finais, Limites e cobertura, Sistema e limites, Escopo e leitura das evidências, Fluxos atuais e ideais (+19 more)

### Community 96 - "council-workspace.tsx"
Cohesion: 0.07
Nodes (32): 1. Diagnóstico da página atual, 2. Hierarquia proposta, 3. Wireframe detalhado, 4. Fluxos de acesso rápido, 5. Componentes existentes a reutilizar e mudanças propostas, 6. Valores, estados e mensagens: salvaguardas, 7. Plano incremental, 8. Critérios de validação (+24 more)

### Community 97 - "adapters/purchases.ts"
Cohesion: 0.20
Nodes (5): AtomicDecision, AtomicReceipt, SupabasePurchaseRequestRepository, toPayload(), toRequest()

### Community 98 - "import-pca-cref15-2027.mjs"
Cohesion: 0.25
Nodes (14): assertOk(), cells(), clean(), env(), estimatedValue(), GROUPS, main(), materialUnit() (+6 more)

### Community 99 - "Documento de Design Técnico: Onda 3 — Documentos Adicionais nos Processos, Centralização da Navegação e UI de Reuniões"
Cohesion: 0.15
Nodes (12): 1. Contexto e Objetivos, 2.1 Modelo de Dados e Banco (Supabase Migration), 2.2 Domínio de Processos e Cálculo de Progresso, 2.3 Interface do Usuário (UI), 2. Subsistema 1: Artefatos Adicionais nos Processos Administrativos, 3.1 Unificação dos Grupos de Navegação (`src/shared/lib/authz/navigation.ts`), 3. Subsistema 2: Centralização da Navegação e Nomenclatura Institucional, 4.1 KPIs e Indicadores no Topo de `/reunioes` (+4 more)

### Community 100 - "concorrencia.sh"
Cohesion: 0.60
Nodes (4): PATH, reserve_client(), send_entry(), concorrencia.sh script

### Community 110 - "Fase 1 — Descoberta e Arquitetura (fonte da verdade)"
Cohesion: 0.17
Nodes (11): 10. Riscos, 1. Regras confirmadas (imutáveis sem decisão do usuário), 2. Decisões pendentes (bloqueios reais), 3. Hipóteses técnicas (documentadas), 4. Mapa de arquitetura, 5. Modelo relacional (núcleo, refinado), 6. Matriz de permissões (resumo), 7. Máquinas de estado (+3 more)

### Community 111 - "Global Constraints"
Cohesion: 0.29
Nodes (6): Global Constraints, Plano de Implementação: Onda 3 — Documentos Adicionais nos Processos, Centralização da Navegação e UI de Reuniões, Task 1: Migração SQL e Modelo de Domínio para Artefatos Adicionais (`OUTRO`), Task 3: Centralização do Módulo Acompanhamento na Navegação Lateral, Task 4: Modernização de UI/UX do Módulo de Reuniões, Task 5: Consolidação Geral, `db:bundle`, `db:check`, Testes 100% e Build

### Community 112 - "seed-demo.mjs"
Cohesion: 0.26
Nodes (8): assertOk(), demoId(), ensureStock(), env, main(), sb, upsertCouncil(), upsertMaterial()

### Community 113 - "identity/actions.ts"
Cohesion: 0.13
Nodes (14): GET, credentialsSchema, emailSchema, homeForCurrentUser(), newPasswordSchema, requestPasswordRecoveryAction(), signInAction(), signOutAction() (+6 more)

### Community 114 - "Documento de Design Técnico: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria"
Cohesion: 0.14
Nodes (13): 1. Contexto e Objetivos, 2.1 Modelo de Dados (Supabase Migration), 2.2 Regras de Negócio e Domínio de Estoque, 2.3 Interfaces de Usuário para Pedidos, 2. Subsistema 1: Pedidos de Materiais (`material_orders`), 3.1 Encerramento de Processo com Documentação Parcial, 3.2 Recebimento de Materiais com Saldo Pendente, 3. Subsistema 2: Justificativas para Conclusão Incompleta (< 100%) (+5 more)

### Community 115 - "Documento de Design Técnico: Redesign Visual e Arquitetura em Abas da Página de Processos"
Cohesion: 0.18
Nodes (10): 1. Contexto e Diagnóstico dos Problemas Atuais, 2. Objetivos do Redesign, 3.1 Cabeçalho & Régua de 4 Métricas (`ProcessHeader`), 3.2 Aba 1: `📁 Documentação (7+N)` (`ProcessDocumentationTab`), 3.3 Aba 2: `🤝 Contratação, Atas & Economia` (`ProcessContractingTab`), 3.4 Aba 3: `⚙️ Governança & Histórico` (`ProcessGovernanceTab`), 3. Arquitetura da Solução e Componentes, 4. Garantia de Compatibilidade e Invariantes (+2 more)

### Community 116 - "Global Constraints"
Cohesion: 0.20
Nodes (9): Global Constraints, Redesign Visual da Página de Processos — Plano de Implementação, Task 1: Componente de Topo Executivo e Régua de Métricas (`ProcessHeader`), Task 2: Linha Compacta de Documento (`CompactDocumentRow`), Task 3: Aba 1 — Pasta Documental (`DocumentationTab`), Task 4: Ajustar Alinhamento do Formulário em `FormalizationCard` e Criar Aba 2 (`ContractingTab`), Task 5: Aba 3 — Governança e Histórico (`GovernanceTab`), Task 6: Orquestração da Página Principal com Tabs (`/processos/[id]/page.tsx`) (+1 more)

### Community 117 - "Plano de testes e validação UX"
Cohesion: 0.20
Nodes (9): Camadas e evidência, E2E e navegação, Estado da execução, Estados e segurança, Gate de baseline técnica, Integridade backend prioritária, Matriz navegador e acessibilidade, Plano de testes e validação UX (+1 more)

### Community 118 - "identity/service.ts"
Cohesion: 0.10
Nodes (12): AtaRepository, CouncilRepository, MembershipRepository, InMemoryCouncilRepository, InMemoryMembershipRepository, assignMembershipSchema, councilFields, createCouncilSchema (+4 more)

### Community 119 - "flow-guide.tsx"
Cohesion: 0.17
Nodes (7): PROCESS_FLOW_STEPS, REQUEST_FLOW_STEPS, REQUEST_LIFECYCLE, REQUEST_RAIL_ALIAS, FlowStep, LifecycleStep, NextStepProps

### Community 120 - "formatDateOnly"
Cohesion: 0.39
Nodes (10): AtaValidityField(), applyStart(), onBrChange(), firstDayOfMonth(), QuickDateButton(), validStartDateFromInput(), computeInitialEndDate(), formatDateOnly() (+2 more)

### Community 121 - "Execução local, deploy e backups"
Cohesion: 0.25
Nodes (7): Aplicar o banco (migrations 0001–0007 + seed + bucket), Backups, Deploy (Vercel + Supabase), Execução local, deploy e backups, Local sem Docker (validação do SQL), Primeiro acesso (cadastro somente por convite, P7), Projeto Supabase e variáveis (estado real)

### Community 122 - "media-actions.ts"
Cohesion: 0.14
Nodes (18): draftSchema, GET(), maxDuration, getUrl(), AUDIO_TYPES, MeetingMediaPanel(), openSavedAudio(), saveAudio() (+10 more)

### Community 123 - "process-actions.tsx"
Cohesion: 0.32
Nodes (8): ProcessActions(), ProcessActionsProps, GovernanceTab(), GovernanceTabProps, BASE_PROPS, PROCESS_TRANSITIONS, ProcessStatus, ProcessRow

### Community 124 - "notifications/service.ts"
Cohesion: 0.30
Nodes (8): ALERT_MILESTONES, AlertCandidate, dedupKey(), DueAlert, reachedMilestone(), selectDueAlerts(), AlertRunSummary, markReadSchema

### Community 125 - "getSession"
Cohesion: 0.08
Nodes (27): Arquitetura (estado atual da implementação), Banco: privilégios e schema `private`, Concorrência e atomicidade, Jobs (Vercel Cron), Sessão e autenticação, Visão geral, POST(), POST() (+19 more)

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

### Community 131 - "email-delivery.ts"
Cohesion: 0.26
Nodes (6): digestMessage(), dispatchNotificationEmails(), EmailDispatchSummary, EmailMessage, EmailSender, groupByRecipient()

### Community 133 - "Pendências e limitações conhecidas"
Cohesion: 0.33
Nodes (5): Decisões do usuário ainda abertas, Limitações de projeto, O que depende do usuário, Pendências e limitações conhecidas, Validação (ver `07-validacao-executada.md`)

### Community 134 - "react"
Cohesion: 0.22
Nodes (8): FixtureReady(), FixtureLayout(), react, MonthDialog(), MonthDialogProps, weekdays, CalendarMark, monthWeeks()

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

### Community 142 - "processes.test.ts"
Cohesion: 0.17
Nodes (15): buildSnapshot(), CompletionEvent, CompletionState, CompletionTransition, DocumentalSnapshot, effectiveProgressPercent(), reevaluateCompletion(), DocumentTypeCode (+7 more)

### Community 150 - "SupabaseContractRepository"
Cohesion: 0.27
Nodes (3): SupabaseContractRepository, toContract(), toPayload()

### Community 151 - "notification-destination.ts"
Cohesion: 0.36
Nodes (7): Lookup, notificationDestination(), NotificationReference, notificationResourceKey(), resolveNotificationDestinations(), ata, contract

### Community 153 - "process-flow-banner.tsx"
Cohesion: 0.33
Nodes (6): ActionControl(), EYEBROW_CLASSES, FlowNextStepBanner(), TONE_CLASSES, FlowActionLink, FlowNextStep

### Community 154 - "ProcessFormalization"
Cohesion: 0.17
Nodes (7): ProcessFormalization, FormalizationFilter, FormalizationRepository, InMemoryFormalizationRepository, fromRow(), SupabaseFormalizationRepository, toRow()

### Community 155 - "relatorios/page.tsx"
Cohesion: 0.43
Nodes (6): metadata, one(), OperationalContent(), ReportsPage(), ReportsPageProps, ReportTabs()

### Community 157 - "council-detail-page.tsx"
Cohesion: 0.23
Nodes (10): CouncilsContent(), CouncilsPage(), metadata, CouncilPage(), metadata, formatWhatsapp(), onlyDigits(), parseWhatsapp() (+2 more)

### Community 159 - "next"
Cohesion: 0.10
Nodes (7): nextConfig, next, CloseContractForm(), Content(), ContractPage(), metadata, CouncilPickerProps

### Community 160 - "cleanup-eligibility.ts"
Cohesion: 0.40
Nodes (5): CLEANUP_WAIT_DAYS, CleanupDecision, CleanupInput, evaluateCleanupEligibility(), addDaysToInstant()

### Community 161 - "hold-rows.ts"
Cohesion: 0.50
Nodes (3): buildHoldRows(), HoldItemInput, HoldRow

### Community 162 - "policy.test.ts"
Cohesion: 0.40
Nodes (3): admin, Role, roleMatrix

## Knowledge Gaps
- **1 isolated node(s):** `PATH`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1035 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **29 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ok()` connect `ok` to `dashboard/page.tsx`, `meetings/service.ts`, `container.ts`, `atas/service.ts`, `vitest`, `inventory/service.ts`, `InventoryService`, `PurchaseRequest`, `inventory/repository.ts`, `compact-document-row.tsx`, `unwrap`, `relatorios/page.tsx`, `council-detail-page.tsx`, `next`, `loadScreen`, `fail`, `Screen`, `result.ts`, `groq.ts`, `LoadingState`, `PageHeader`, `db.ts`, `suppliers/service.ts`, `Result`, `detailed.ts`, `audit/service.ts`, `identity.ts`, `AdministrativeProcess`, `handler.ts`, `calendario/page.tsx`, `formalizations/actions.ts`, `file-upload.tsx`, `can`, `MaterialOrder`, `db.ts`, `solicitacoes/[id]/page.tsx`, `ActionForm`, `validity.ts`, `lucide-react`, `appointment-actions.ts`, `adapters/purchases.ts`, `identity/actions.ts`, `identity/service.ts`, `media-actions.ts`, `notifications/service.ts`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **What connects `PATH` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `dashboard/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0672316384180791 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `dashboard/page.tsx`, `meetings/service.ts`, `email-delivery.ts`, `process-view.tsx`, `atas/service.ts`, `inventory/service.ts`, `pdf-charts.ts`, `InventoryService`, `pdf.ts`, `processes.test.ts`, `PurchaseRequest`, `compact-document-row.tsx`, `package.json`, `simple-table.tsx`, `price-research-form.tsx`, `Button`, `notification-destination.ts`, `formatCurrency`, `ok`, `fields.tsx`, `process-attachment-sheet.tsx`, `request-facets.ts`, `council-detail-page.tsx`, `flow-next-step.ts`, `hold-rows.ts`, `policy.test.ts`, `Screen`, `result.ts`, `navigation.ts`, `groq.ts`, `extract-request/route.ts`, `detailed.ts`, `data-table-logic.ts`, `formalization.ts`, `request-template.ts`, `handler.ts`, `calendario/page.tsx`, `formalizations/actions.ts`, `file-upload.tsx`, `cnpj.ts`, `MaterialOrder`, `callback-server.mjs`, `process-history.ts`, `contracts/actions.ts`, `solicitacoes/[id]/page.tsx`, `import-pca-crcpi-2027.mjs`, `validity.ts`, `movement-form.tsx`, `analysis.ts`, `new-ata-form.tsx`, `time.ts`, `appointment-actions.ts`, `council-workspace.tsx`, `identity/service.ts`, `formatDateOnly`, `media-actions.ts`, `process-actions.tsx`, `notifications/service.ts`, `getSession`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `meetings/service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10695187165775401 - nodes in this community are weakly interconnected._
- **Why does `fail()` connect `fail` to `meetings/service.ts`, `container.ts`, `atas/service.ts`, `vitest`, `inventory/service.ts`, `InventoryService`, `PurchaseRequest`, `inventory/repository.ts`, `compact-document-row.tsx`, `unwrap`, `ok`, `result.ts`, `groq.ts`, `LoadingState`, `PageHeader`, `db.ts`, `suppliers/service.ts`, `Result`, `detailed.ts`, `runAction`, `audit/service.ts`, `identity.ts`, `AdministrativeProcess`, `handler.ts`, `calendario/page.tsx`, `formalizations/actions.ts`, `file-upload.tsx`, `can`, `MaterialOrder`, `db.ts`, `solicitacoes/[id]/page.tsx`, `ActionForm`, `validity.ts`, `appointment-actions.ts`, `adapters/purchases.ts`, `identity/actions.ts`, `identity/service.ts`, `media-actions.ts`, `notifications/service.ts`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `memory-repositories.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06060606060606061 - nodes in this community are weakly interconnected._