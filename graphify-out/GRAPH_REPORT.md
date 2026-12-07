# Graph Report - Warleysales  (2026-12-07)

## Corpus Check
- 630 files · ~309,009 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 2, .css 2, .example 1)

## Summary
- 3876 nodes · 13417 edges · 167 communities (136 shown, 31 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 463 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fd478129`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- relatorios/page.tsx
- purchases/service.ts
- memory-repositories.ts
- toFortalezaDate
- InventoryService
- meetings/service.ts
- Contract
- vitest
- inventory/service.ts
- pdf-charts.ts
- MaterialOrder
- container.ts
- public.forbid_mutation
- NotificationRepository
- Tarefas
- alert-source.ts
- PurchaseRequest
- public.receive_purchase_request
- request-status.ts
- compact-document-row.tsx
- package.json
- simple-table.tsx
- reunioes/page.tsx
- orders/actions.ts
- processes.test.ts
- unwrap
- plan-calendar.ts
- Input
- navigation.ts
- process-view.tsx
- solicitacoes/page.tsx
- result.ts
- public.profiles
- fail
- solicitacoes/[id]/page.tsx
- public.correct_purchase_request
- processes/service.ts
- process-attachment-sheet.tsx
- public.receive_purchase_request
- process-view.tsx
- dependencies
- atas/service.ts
- suppliers/service.ts
- processes.ts
- public.record_meeting_evidence
- extract-request/route.ts
- report-download-grid.tsx
- process-actions.tsx
- apply_all.sql
- audit/service.ts
- check-supabase.mjs
- identity.ts
- db.ts
- processes-table.tsx
- notifications/service.ts
- request-template.ts
- handler.ts
- PageHeader
- repositories.ts
- can
- repositories.ts
- components.json
- AdministrativeProcess
- Auditoria de desempenho do Warley
- RetentionRepository
- runAction
- cnpj.ts
- compilerOptions
- toast-store.ts
- MaterialOrder
- compilerOptions
- callback-server.mjs
- process-history.ts
- Design Spec: Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel"
- contracts.ts
- new-ata-form.tsx
- check-supabase.mjs
- ActionForm
- formalizations/actions.ts
- import-pca-crcpi-2027.mjs
- public.schedule_calendar_follow_up
- notification-destination.ts
- PDFReport
- Fluxos atuais e ideais
- material-order-dialog.tsx
- scripts
- Especificação de Design: Vínculo Solicitação-Processo e Painel Rápido de Anexagem
- pdf.ts
- 2. Requisitos e Casos de Uso
- Arquitetura proposta
- Proposta de experiência simplificada
- formalizations/actions.ts
- time.ts
- Arquitetura (estado atual da implementação)
- pg_temp.act_as
- @supabase/supabase-js
- groq.ts
- detailed-charts.ts
- public.receive_purchase_request_for_selected_contract
- estoque/page.tsx
- concorrencia.sh
- bundle-migrations.sh script
- vercel.json
- Fase 1 — Descoberta e Arquitetura (fonte da verdade)
- link-process-form.tsx
- processes.ts
- identity/actions.ts
- Documento de Design Técnico: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria
- Documento de Design Técnico: Redesign Visual e Arquitetura em Abas da Página de Processos
- Global Constraints
- Plano de testes e validação UX
- ok
- analysis.ts
- agenda-board.test.tsx
- Execução local, deploy e backups
- media-actions.ts
- loadScreen
- pdf/route.ts
- atas/extract-pdf/route.ts
- Validação realmente executada
- process-attachment-sheet.tsx
- Global Constraints
- Checklist de execução
- Execução dos blocos 1 e 2
- SupabaseCouncilRepository
- Pendências e limitações conhecidas
- SupabaseDocumentRepository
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
- InMemoryNotificationRepository
- src/app/layout.tsx
- inventory/actions.ts
- cleanup-eligibility.ts
- ProcessFormalization
- badge.tsx
- react
- next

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
- `2.2 Domínio de Processos e Cálculo de Progresso` --references--> `calculateProgress()`  [INFERRED]
  docs/superpowers/specs/2026-11-10-onda3-documentos-adicionais-navegacao-reunioes-design.md → src/modules/processes/domain/progress.ts

## Import Cycles
- None detected.

## Communities (167 total, 31 thin omitted)

### Community 0 - "relatorios/page.tsx"
Cohesion: 0.15
Nodes (16): BigStat(), ChartCard(), HomeOverview(), HomeOverviewProps, PROCESS_BAR, PROCESS_LABEL, baseAtas, baseContracts (+8 more)

### Community 1 - "purchases/service.ts"
Cohesion: 0.07
Nodes (33): PurchaseRequest, PurchaseRequestEvent, RequestStatus, applyReceipt(), ReceiptItemResult, ReceiptItemState, ReceiptLine, ReceiptOutcome (+25 more)

### Community 2 - "memory-repositories.ts"
Cohesion: 0.05
Nodes (12): InMemoryAtaRepository, InMemoryContractRepository, FailingRepository, InMemoryStorage, InMemoryMeetingRepository, isValidAttachment(), InMemoryPurchaseRequestRepository, InMemorySupplierRepository (+4 more)

### Community 3 - "toFortalezaDate"
Cohesion: 0.22
Nodes (15): auditEvents(), buildDetailedReport(), date(), DetailedFilter, first(), kinds, parseDetailedFilter(), followedProcessIds() (+7 more)

### Community 4 - "InventoryService"
Cohesion: 0.14
Nodes (29): Contratos de serviço, Task 3: Serviço de Formalização e Veredito de Warley (`FormalizationService`), 3.2. Serviços e Ações, AtaService, ContractService, setup(), InMemoryDocumentRepository, DocumentService (+21 more)

### Community 5 - "meetings/service.ts"
Cohesion: 0.10
Nodes (20): changeMeetingStatus(), MEETING_TRANSITIONS, MeetingStatus, MeetingRepository, ActionItem, actionItemSchema, changeMeetingStatusSchema, Meeting (+12 more)

### Community 6 - "Contract"
Cohesion: 0.19
Nodes (18): AtaExtension, ExtensionRequest, original, addAmendment(), AmendmentInput, ContractAmendment, ContractTerms, currentTerms() (+10 more)

### Community 7 - "vitest"
Cohesion: 0.08
Nodes (57): vitest, loadLookupsMock, loadScreenMock, loadScreenMock, loadLookupsMock, loadScreenMock, { loadScreenMock, loadLookupsMock }, activeAta() (+49 more)

### Community 8 - "inventory/service.ts"
Cohesion: 0.06
Nodes (56): StockSectionProps, calculateContractAtaValue(), none, classifyStockLevel(), CRITICAL_RATIO, reconciliationDifference(), StockLevel, stockLevelLabel (+48 more)

### Community 9 - "pdf-charts.ts"
Cohesion: 0.15
Nodes (30): DetailedPdfOptions, drawSectionHeading(), applyLetterheadFooters(), CONTENT_WIDTH, donutSlicePath(), drawBrandMark(), drawChartCardFrame(), drawDonutChart() (+22 more)

### Community 10 - "MaterialOrder"
Cohesion: 0.07
Nodes (32): Global Constraints, Plano de Implementação: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria, Task 1: Migração SQL e Modelo de Domínio de Pedidos de Materiais (`material_orders`), Task 2: Serviços de Domínio e Repositórios de Pedidos de Materiais, Task 3: Server Actions e Interfaces de Pedidos no Portal do Órgão e Fila de Warley, Task 4: Justificativa Obrigatória para Encerramento Incompleto (< 100%), Task 5: Trilha de Auditoria Multidimensional (Filtros Avançados no Serviço e Adapters), Task 6: Reformulação da Página de Relatórios e Tela de Auditoria com Abas e Filtros (+24 more)

### Community 11 - "container.ts"
Cohesion: 0.10
Nodes (15): AtaRepository, ContractRepository, CouncilRepository, MembershipRepository, InMemoryCouncilRepository, InMemoryMembershipRepository, assignMembershipSchema, councilFields (+7 more)

### Community 12 - "public.forbid_mutation"
Cohesion: 0.04
Nodes (71): contract_ata_items_ata_item_id_idx, contract_ata_items_contract_id_idx, contract_ata_process_insert, contract_ata_process_update, contract_receipt_line_integrity, contract_receipt_lines_contract_idx, contracts_ata_id_idx, idx_ata_allocations_council_id (+63 more)

### Community 13 - "NotificationRepository"
Cohesion: 0.26
Nodes (6): digestMessage(), dispatchNotificationEmails(), EmailDispatchSummary, EmailMessage, EmailSender, groupByRecipient()

### Community 14 - "Tarefas"
Cohesion: 0.06
Nodes (33): Ordem e checkpoints, Regras, Roadmap de implementação, Tarefas, UX-01 — Verificar isolamento E2E existente, UX-02 — Tornar compra/recebimento íntegros, UX-03 — Verificar policy e guards por serviço, UX-04 — Corrigir ajuste e linhas de solicitação (+25 more)

### Community 15 - "alert-source.ts"
Cohesion: 0.20
Nodes (6): AlertEntityType, AlertMilestone, NotificationRepository, AppNotification, ExpiringItem, NotificationRow

### Community 16 - "PurchaseRequest"
Cohesion: 0.18
Nodes (4): changeRequestStatus(), PurchaseRequestRepository, PurchaseRequest, PurchaseRequestService

### Community 17 - "public.receive_purchase_request"
Cohesion: 0.06
Nodes (34): public.append_commitment_event(), public.save_ata(), public.save_contract(), trg_ata_commitments_immutable, trg_ata_extensions_immutable, trg_contract_amendments_immutable, public.append_commitment_event(), trg_ata_commitments_no_truncate (+26 more)

### Community 18 - "request-status.ts"
Cohesion: 0.30
Nodes (9): changeTransferStatus(), HOLDS_RESERVATION, receiveEffect(), stockEffectFor(), TRANSFER_TRANSITIONS, TransferStockEffect, canTransition(), checkTransition() (+1 more)

### Community 19 - "compact-document-row.tsx"
Cohesion: 0.09
Nodes (45): Task 2: Interface de Artefatos Adicionais no Drawer e na Página do Processo, Task 6: Painel Lateral (*Sheet*) de Anexagem Rápida em `/processos`, 4.3. Componente `ProcessAttachmentSheet` em `/processos`, react-dom, ArchiveDocumentButton(), CompactDocumentFile, CompactDocumentRow(), handleDownload() (+37 more)

### Community 20 - "package.json"
Cohesion: 0.12
Nodes (22): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.4.6, tailwindcss@^4, @tailwindcss/turbopack@^4, @types/node@^22.20.5, @types/react@^19 (+14 more)

### Community 21 - "simple-table.tsx"
Cohesion: 0.06
Nodes (70): Task 3: Reestruturação da Visão Geral em 4 KPIs Mestres e Grid 2 Colunas Balanceadas, lucide-react, weekdays, ApprovalQueue(), ApprovalQueueProps, PendingApprovalItem, DashboardFilters(), DashboardFiltersProps (+62 more)

### Community 22 - "reunioes/page.tsx"
Cohesion: 0.11
Nodes (27): CalendarOrgFilter(), CalendarOrgFilterProps, hrefFor(), CalendarReportPanel(), CalendarReportPanelProps, CalendarioPage(), Content(), metadata (+19 more)

### Community 23 - "orders/actions.ts"
Cohesion: 0.27
Nodes (12): handleApprove(), handleConfirmReject(), approveMaterialOrderAction(), cancelMaterialOrderAction(), createMaterialOrderAction(), extractCreatePayload(), extractOrderId(), extractRejectPayload() (+4 more)

### Community 24 - "processes.test.ts"
Cohesion: 0.27
Nodes (9): buildSnapshot(), CompletionEvent, CompletionState, CompletionTransition, effectiveProgressPercent(), reevaluateCompletion(), allSeven(), attach() (+1 more)

### Community 25 - "unwrap"
Cohesion: 0.11
Nodes (7): SupabaseNotificationRepository, toNotification(), SupabaseMaterialOrderRepository, SupabaseRetentionRepository, toIso(), unwrap(), SupabaseJobRunRepository

### Community 26 - "plan-calendar.ts"
Cohesion: 0.08
Nodes (35): MonthDialog(), MonthDialogProps, CalendarCouncilSummary, CalendarMonthSummary, CalendarKind, CalendarMark, calendarMarks(), CalendarMarksOptions (+27 more)

### Community 27 - "Input"
Cohesion: 0.10
Nodes (29): CurrencyFixture(), AtaMaterialLine, AtaMaterialsValues(), buildDrafts(), parseMoney(), ProductField(), ProductFieldProps, exactProduct() (+21 more)

### Community 28 - "navigation.ts"
Cohesion: 0.05
Nodes (47): Global Constraints, Plano de Implementação: Onda 3 — Documentos Adicionais nos Processos, Centralização da Navegação e UI de Reuniões, Task 1: Migração SQL e Modelo de Domínio para Artefatos Adicionais (`OUTRO`), Task 3: Centralização do Módulo Acompanhamento na Navegação Lateral, Task 4: Modernização de UI/UX do Módulo de Reuniões, Task 5: Consolidação Geral, `db:bundle`, `db:check`, Testes 100% e Build, NavigationFixture(), AuthenticatedShell() (+39 more)

### Community 29 - "process-view.tsx"
Cohesion: 0.09
Nodes (32): FormalizationSupplier, ActionControl(), EYEBROW_CLASSES, FlowNextStepBanner(), TONE_CLASSES, PROCESS_TAB_IDS, processTabFromSearch(), ProcessTabId (+24 more)

### Community 30 - "solicitacoes/page.tsx"
Cohesion: 0.12
Nodes (30): Content(), metadata, ProcessesPage(), ProcessAttachmentSheet(), Content(), metadata, RequestsPage(), citedInstruments() (+22 more)

### Community 31 - "result.ts"
Cohesion: 0.09
Nodes (46): ACTION_LABEL, Content(), metadata, RetentionPage(), buildAtaBalanceRows(), AtaPage(), Content(), metadata (+38 more)

### Community 32 - "public.profiles"
Cohesion: 0.12
Nodes (32): public.administrative_processes, public.ata_allocations, public.ata_commitments, public.ata_extensions, public.ata_items, public.attachments, public.contract_amendments, public.contracts (+24 more)

### Community 33 - "fail"
Cohesion: 0.10
Nodes (8): validateAllocations(), PriceRegistrationAta, Contract, guard(), Actor, authorize(), fail(), parseInput()

### Community 34 - "solicitacoes/[id]/page.tsx"
Cohesion: 0.12
Nodes (25): buildStockEntrySources(), RECEIVABLE, StockEntryItem, Content(), metadata, RequestPage(), AtaView, ProcessView (+17 more)

### Community 35 - "public.correct_purchase_request"
Cohesion: 0.11
Nodes (16): trg_audit_logs_immutable, idx_administrative_processes_created_by, idx_audit_logs_actor_id, public.correct_purchase_request(), public.set_document_exception(), public.set_process_estimated_value(), public.set_process_validity_start_date(), public.set_process_contracting_mode() (+8 more)

### Community 36 - "processes/service.ts"
Cohesion: 0.09
Nodes (24): Task 2: Geração Automática do Próximo Número de Processo (`nextSequence`), AuditRecorder, DocumentRepository, StoragePort, isVisibleAttachment(), SavingsSummary, formatProcessNumber(), ProcessRepository (+16 more)

### Community 37 - "process-attachment-sheet.tsx"
Cohesion: 0.12
Nodes (25): ComponentShowcase(), fixtureOrder, props, rows, MeetingDialog(), MeetingDialogProps, openProcessAttachment(), ProcessAttachmentSheetInner() (+17 more)

### Community 38 - "public.receive_purchase_request"
Cohesion: 0.04
Nodes (46): public.apply_stock_mutation(), public.save_purchase_request(), public.save_transfer(), trg_stock_movements_immutable, idx_attachments_council_id, idx_attachments_type_code, idx_attachments_uploaded_by, idx_councils_responsible_user_id (+38 more)

### Community 39 - "process-view.tsx"
Cohesion: 0.07
Nodes (49): @base-ui/react, cn, AtaBalancePanel(), AtaBalanceRow, NewContractForm(), Option, ProcessOption, SupplierOption (+41 more)

### Community 40 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @base-ui/react@^1.9.0, cn@^0.5.2, gsap@^3.15.0, @gsap/react@^2.1.2, lucide-react@^1.66.0, next@16.4.6, pdf-lib@^1.17.1 (+11 more)

### Community 41 - "atas/service.ts"
Cohesion: 0.08
Nodes (30): AtaBalance, CommitmentEvent, CommitmentEventType, CommitRequest, computeAtaBalance(), CouncilAllocation, validateCommitment(), ATA_INITIAL_YEARS (+22 more)

### Community 42 - "suppliers/service.ts"
Cohesion: 0.16
Nodes (6): SupplierRepository, createSupplierSchema, Supplier, supplierFields, updateSupplierSchema, SupabaseSupplierRepository

### Community 43 - "processes.ts"
Cohesion: 0.11
Nodes (19): attachmentIdSchema, PreparedUpload, prepareUploadSchema, uploadDocumentSchema, ADDITIONAL_DOCUMENT_TYPE_CODES, ADDITIONAL_DOCUMENT_TYPES, AdditionalDocumentTypeCode, ALL_DOCUMENT_TYPE_CODES (+11 more)

### Community 44 - "public.record_meeting_evidence"
Cohesion: 0.14
Nodes (16): public.save_meeting(), idx_meeting_action_items_meeting_id, idx_meeting_action_items_responsible_id, idx_meetings_created_by, idx_meetings_minutes_registered_by, keep_meeting_task_completion, private.keep_meeting_task_completion(), public.meeting_attendance (+8 more)

### Community 45 - "extract-request/route.ts"
Cohesion: 0.15
Nodes (16): mammoth@^1.13.0, mammoth, xlsx, POST(), detectRequestDocument(), extractRequestDocumentText(), extractSpreadsheetText(), extractWordText() (+8 more)

### Community 46 - "report-download-grid.tsx"
Cohesion: 0.20
Nodes (16): REPORT_ICONS, ReportCollaboratorOption, ReportCouncilOption, ReportDownloadGrid(), ReportDownloadGridProps, scopeBadgeForCard(), DetailedKind, buildDetailedReportUrl() (+8 more)

### Community 47 - "process-actions.tsx"
Cohesion: 0.28
Nodes (9): ProcessActions(), ProcessActionsProps, GovernanceTab(), GovernanceTabProps, BASE_PROPS, changeProcessStatus(), PROCESS_TRANSITIONS, ProcessStatus (+1 more)

### Community 48 - "apply_all.sql"
Cohesion: 0.06
Nodes (87): administrative_processes_responsible_id_idx, administrative_processes_responsible_membership, calendar_appointments_scope_date_idx, check_staff_membership, council_memberships_one_director, idx_administrative_processes_created_by, idx_attachments_council_id, idx_attachments_type_code (+79 more)

### Community 49 - "audit/service.ts"
Cohesion: 0.17
Nodes (11): AuditRepository, parseDateRange(), AuditEntry, AuditFilter, AuditResult, NewAuditEntry, AuditRow, parseDateRange() (+3 more)

### Community 50 - "check-supabase.mjs"
Cohesion: 0.09
Nodes (15): evidence, routes, sanitizeText(), sanitizeUrl(), destinations, @playwright/test@^1.65.1, envFiles, envNames (+7 more)

### Community 51 - "identity.ts"
Cohesion: 0.10
Nodes (12): MembershipRecord, ProfileSummary, STAFF_CATEGORIES, STAFF_CATEGORY_LABELS, StaffCategory, MembershipDirectory, CouncilRow, MembershipRow (+4 more)

### Community 52 - "db.ts"
Cohesion: 0.22
Nodes (7): BUSINESS_CODES, BusinessCode, DatabaseError, DbErrorShape, DbResponse, MAX_CAS_ATTEMPTS, toIsoOrNull()

### Community 53 - "processes-table.tsx"
Cohesion: 0.08
Nodes (46): columns, Kind, kinds, processRows, RouteFixture(), rows, titles, ProcessHeader() (+38 more)

### Community 54 - "notifications/service.ts"
Cohesion: 0.27
Nodes (9): ALERT_MILESTONES, AlertCandidate, dedupKey(), DueAlert, reachedMilestone(), selectDueAlerts(), AlertRunSummary, markReadSchema (+1 more)

### Community 55 - "request-template.ts"
Cohesion: 0.16
Nodes (19): GET(), buildRequestExcelTemplate(), buildRequestWordTemplate(), escapeXml(), htmlTablesToMatrices(), ITEM_ALIASES, matchAlias(), normalizeHeader() (+11 more)

### Community 56 - "handler.ts"
Cohesion: 0.10
Nodes (23): GET, GET, provisionCouncilAccess(), schema, countUnreadAlerts, EntityCouncilRow, fetchAuthorizedIds(), NotificationReference (+15 more)

### Community 57 - "PageHeader"
Cohesion: 0.15
Nodes (17): AdministrationPage(), Content(), LINKS, metadata, Content(), metadata, UsersPage(), metadata (+9 more)

### Community 58 - "repositories.ts"
Cohesion: 0.16
Nodes (12): TransferStatus, TransferRepository, advanceTransferSchema, requestTransferSchema, Transfer, TransferEvent, TransferItem, SupabaseTransferRepository (+4 more)

### Community 59 - "can"
Cohesion: 0.14
Nodes (27): zod, saveProcessContractingMode(), saveProcessEstimatedValue(), documentExceptionAction(), lineSchema, saveProcessPriceResearch(), saveProcessValidityStartDate(), createRequestFormAction() (+19 more)

### Community 60 - "repositories.ts"
Cohesion: 0.16
Nodes (11): GET(), GET(), Home(), RedirectHome(), computeColumnWidths(), detailedReportPdf(), resolveReportBranding(), getServices() (+3 more)

### Community 61 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 62 - "AdministrativeProcess"
Cohesion: 0.08
Nodes (12): 3.3. Repositório e Camada de Domínio, sanitizeFileName(), SIGNATURES, startsWith(), pdf, ValidatedFile, validateUpload(), Attachment (+4 more)

### Community 63 - "Auditoria de desempenho do Warley"
Cohesion: 0.20
Nodes (9): Arquitetura e caminho dos dados, Auditoria de desempenho do Warley, Diagnóstico executivo, Gargalos priorizados, IA, Implementação posterior à auditoria, Matriz de regressão, Medições e limites (+1 more)

### Community 64 - "RetentionRepository"
Cohesion: 0.18
Nodes (6): InMemoryRetentionRepository, RetentionRepository, CleanupRun, RetentionAuthorization, RetentionHold, HoldRow

### Community 65 - "runAction"
Cohesion: 0.10
Nodes (33): addAmendmentFormAction(), closeContractFormAction(), createContractFormAction(), linkContractProcessFormAction(), optionalNumber(), optionalText(), processReturnPath(), manualDeleteFormAction() (+25 more)

### Community 66 - "cnpj.ts"
Cohesion: 0.73
Nodes (4): checkDigit(), formatCnpj(), isValidCnpj(), onlyDigits()

### Community 67 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 68 - "toast-store.ts"
Cohesion: 0.26
Nodes (10): dismissToast(), emit(), EMPTY, listeners, showToast(), ToastKind, ToastMessage, toasts (+2 more)

### Community 69 - "MaterialOrder"
Cohesion: 0.12
Nodes (18): Frontend, API e banco, MaterialOrderFilter, ApproveMaterialOrderInput, approveMaterialOrderSchema, CancelMaterialOrderInput, cancelMaterialOrderSchema, CreateMaterialOrderInput, createMaterialOrderItemSchema (+10 more)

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

### Community 74 - "contracts.ts"
Cohesion: 0.23
Nodes (5): ContractRow, SupabaseContractRepository, toContract(), toPayload(), RpcOutcome

### Community 75 - "new-ata-form.tsx"
Cohesion: 0.16
Nodes (17): AtaValidityField(), applyStart(), onBrChange(), firstDayOfMonth(), QuickDateButton(), validStartDateFromInput(), matchPdfItems(), NewAtaForm() (+9 more)

### Community 76 - "check-supabase.mjs"
Cohesion: 0.22
Nodes (7): admin, anon, bucket, env, opts, results, TABLES

### Community 77 - "ActionForm"
Cohesion: 0.08
Nodes (54): Option, RetentionForms(), MembershipForms(), Option, ProvisionCouncilForm(), StaffCategoryForm(), MarkReadForm(), EditCouncilForm() (+46 more)

### Community 78 - "formalizations/actions.ts"
Cohesion: 0.22
Nodes (15): on_auth_user_created, private.has_council_access(), private.has_council_role(), private.is_central_admin(), public.audit_logs, public.council_memberships, public.councils, public.handle_new_user() (+7 more)

### Community 79 - "import-pca-crcpi-2027.mjs"
Cohesion: 0.08
Nodes (40): assertOk(), buildNote(), cleanText(), contractingForm(), groupLabel(), loadEnv(), main(), moneyBr() (+32 more)

### Community 80 - "public.schedule_calendar_follow_up"
Cohesion: 0.31
Nodes (4): calendar_appointments_root_idx, calendar_appointments_source_idx, calendar_appointments_source_root_unique, public.schedule_calendar_follow_up()

### Community 81 - "notification-destination.ts"
Cohesion: 0.36
Nodes (7): Lookup, notificationDestination(), NotificationReference, notificationResourceKey(), resolveNotificationDestinations(), ata, contract

### Community 83 - "Fluxos atuais e ideais"
Cohesion: 0.33
Nodes (5): Escopo e leitura das evidências, Fluxos atuais e ideais, Fluxos por módulo e rota, Limites, prioridade e aceitação global, Perfis e regras transversais

### Community 84 - "material-order-dialog.tsx"
Cohesion: 0.16
Nodes (14): 5. Componentes existentes a reutilizar e mudanças propostas, CouncilWorkspace(), CouncilWorkspaceProps, ActionHub(), ActionItem, buildCouncilActions(), AvailableStockItem, MaterialOrderDialog() (+6 more)

### Community 85 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, db:bundle, db:check, db:seed-demo, dev, e2e, lint (+3 more)

### Community 86 - "Especificação de Design: Vínculo Solicitação-Processo e Painel Rápido de Anexagem"
Cohesion: 0.12
Nodes (15): 1. Visão Geral e Contexto, 2. Requisitos e Casos de Uso, 3.1. Banco de Dados (PostgreSQL / Supabase), 3.2. Sequenciamento de Processos (`nextProcessNumber`), 3. Arquitetura e Modelo de Dados, 4.1. Formulário em `/solicitacoes/nova`, 4.2. Card em `/solicitacoes/[id]`, 4. Design de Interface (UI/UX) (+7 more)

### Community 87 - "pdf.ts"
Cohesion: 0.20
Nodes (17): pdf-lib, ChartColor, ChartDatum, embedPdfFonts(), COLORS, createBase(), drawHorizontalBarChart(), drawMetricCards() (+9 more)

### Community 88 - "2. Requisitos e Casos de Uso"
Cohesion: 0.14
Nodes (13): 1. Visão Geral e Objetivos, 2. Requisitos e Casos de Uso, 3.1. Migração PostgreSQL / Supabase, 3. Modelo de Dados e Arquitetura, 4. Segurança, Permissões e Auditoria, 5. Estratégia de Testes, Especificação de Design: Onda 1 — Estoque Bloqueado, Formalização, Economia e Usabilidade, UC-01: Registro do Valor Estimado e Bloqueio de Estoque (+5 more)

### Community 89 - "Arquitetura proposta"
Cohesion: 0.12
Nodes (15): Arquitetura proposta, Ações e integridade, Consultas, atualização e performance, Estados explícitos, Estrutura lógica existente a preservar, Formulários e acessibilidade, Indicadores e domínios, Integrações e segurança operacional (+7 more)

### Community 90 - "Proposta de experiência simplificada"
Cohesion: 0.14
Nodes (13): Decisões pendentes e salvaguardas, Diagnóstico, Exemplos de tela, Fluxos atuais versus proposta, Início proposto, Menu proposto, Nomes recomendados, Objetivo e limites (+5 more)

### Community 91 - "formalizations/actions.ts"
Cohesion: 0.16
Nodes (15): Task 4: Card de Formalização no Processo e Cálculo de Economia em Tempo Real, Conclusões classificadas e prioridade revisada, Diagnóstico validado de UX, Escopo e confiança, Fase 0 — capacidade e resultados finais, Limites e cobertura, Sistema e limites, handleQuickHomologate() (+7 more)

### Community 92 - "time.ts"
Cohesion: 0.13
Nodes (29): AgendaBoard(), dateLabel(), FormState, hours, monthLabel(), MonthPlan, Option, Person (+21 more)

### Community 93 - "Arquitetura (estado atual da implementação)"
Cohesion: 0.29
Nodes (6): Arquitetura (estado atual da implementação), Banco: privilégios e schema `private`, Concorrência e atomicidade, Jobs (Vercel Cron), Sessão e autenticação, Visão geral

### Community 94 - "pg_temp.act_as"
Cohesion: 0.12
Nodes (15): idx_material_order_items_material, idx_material_order_items_order, idx_material_orders_council, idx_material_orders_created_at, idx_material_orders_requested_by, idx_material_orders_status, public.material_order_items, public.material_orders (+7 more)

### Community 95 - "@supabase/supabase-js"
Cohesion: 0.11
Nodes (20): @supabase/ssr@^0.12.7, @supabase/ssr, @supabase/supabase-js, ALLOWED_NEXT, GET(), createClient, eventTypes, followUpInput (+12 more)

### Community 96 - "groq.ts"
Cohesion: 0.06
Nodes (47): 1. Diagnóstico da página atual, 2. Hierarquia proposta, 3. Wireframe detalhado, 4. Fluxos de acesso rápido, 6. Valores, estados e mensagens: salvaguardas, 7. Plano incremental, 8. Critérios de validação, Decisões para aprovação (+39 more)

### Community 97 - "detailed-charts.ts"
Cohesion: 0.24
Nodes (14): buildChartsForDetailedReport(), buildFallbackExecutiveInsights(), countByColumn(), formatMoneyShort(), HUMAN_LABELS, humanizeIndicatorLabel(), humanizeReportCell(), parseBrNumber() (+6 more)

### Community 99 - "estoque/page.tsx"
Cohesion: 0.12
Nodes (36): AlertsPage(), Content(), metadata, AtasPage(), Content(), metadata, Content(), ContractsPage() (+28 more)

### Community 100 - "concorrencia.sh"
Cohesion: 0.60
Nodes (4): PATH, reserve_client(), send_entry(), concorrencia.sh script

### Community 110 - "Fase 1 — Descoberta e Arquitetura (fonte da verdade)"
Cohesion: 0.17
Nodes (11): 10. Riscos, 1. Regras confirmadas (imutáveis sem decisão do usuário), 2. Decisões pendentes (bloqueios reais), 3. Hipóteses técnicas (documentadas), 4. Mapa de arquitetura, 5. Modelo relacional (núcleo, refinado), 6. Matriz de permissões (resumo), 7. Máquinas de estado (+3 more)

### Community 111 - "link-process-form.tsx"
Cohesion: 0.44
Nodes (8): ataStepFormAction(), createAtaFormAction(), linkAtaProcessFormAction(), optionalId(), processReturnPath(), readProcessItems(), setAllocationsFormAction(), toNumber()

### Community 112 - "processes.ts"
Cohesion: 0.22
Nodes (9): AttachmentForProgress, DocumentalSnapshot, DocumentTypeCode, AttachmentRow, SnapshotJson, snapshotToJson(), SupabaseProcessRepository, toProcess() (+1 more)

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

### Community 118 - "ok"
Cohesion: 0.07
Nodes (11): Council, parseProcessNumber(), isUniqueViolation(), PermissionAction, readableCouncilIds(), admin, Role, roleMatrix (+3 more)

### Community 119 - "analysis.ts"
Cohesion: 0.26
Nodes (11): ReportAnalysisPanel(), generateReportAnalysis(), analysisSchema, fallbackReportAnalysis(), operationalSources(), parseReportAnalysis(), ReportAnalysis, ReportSource (+3 more)

### Community 120 - "agenda-board.test.tsx"
Cohesion: 0.27
Nodes (10): crcCouncil, crefCouncil, otherCouncil, COUNCIL_TONE_CRC, COUNCIL_TONE_CREF, councilShortLabel(), councilToneClasses(), normalizeAcronym() (+2 more)

### Community 121 - "Execução local, deploy e backups"
Cohesion: 0.25
Nodes (7): Aplicar o banco (migrations 0001–0007 + seed + bucket), Backups, Deploy (Vercel + Supabase), Execução local, deploy e backups, Local sem Docker (validação do SQL), Primeiro acesso (cadastro somente por convite, P7), Projeto Supabase e variáveis (estado real)

### Community 122 - "media-actions.ts"
Cohesion: 0.11
Nodes (23): draftSchema, GET(), maxDuration, AUDIO_TYPES, MeetingMediaPanel(), openSavedAudio(), saveAudio(), MeetingOption (+15 more)

### Community 123 - "loadScreen"
Cohesion: 0.32
Nodes (10): first(), ReportCentral(), metadata, one(), OperationalContent(), ReportsPage(), ReportsPageProps, ReportTabs() (+2 more)

### Community 124 - "pdf/route.ts"
Cohesion: 0.47
Nodes (7): branding(), download(), GET(), calculateSavings(), demoCouncilIds(), hasOperationalData(), savingsForExport()

### Community 125 - "atas/extract-pdf/route.ts"
Cohesion: 0.11
Nodes (19): ai@^7.0.159, @ai-sdk/groq@^4.0.74, unpdf@^1.6.2, ai, @ai-sdk/groq, unpdf, POST(), POST() (+11 more)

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

### Community 131 - "SupabaseCouncilRepository"
Cohesion: 0.39
Nodes (3): SupabaseCouncilRepository, toCouncil(), toRow()

### Community 133 - "Pendências e limitações conhecidas"
Cohesion: 0.33
Nodes (5): Decisões do usuário ainda abertas, Limitações de projeto, O que depende do usuário, Pendências e limitações conhecidas, Validação (ver `07-validacao-executada.md`)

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

### Community 151 - "src/app/layout.tsx"
Cohesion: 0.33
Nodes (5): geistMono, jakarta, metadata, RootLayout(), Toaster()

### Community 152 - "inventory/actions.ts"
Cohesion: 0.57
Nodes (6): createMaterialFormAction(), done(), readMovementLines(), registerMovementFormAction(), setMinimumFormAction(), toNumber()

### Community 153 - "cleanup-eligibility.ts"
Cohesion: 0.40
Nodes (5): CLEANUP_WAIT_DAYS, CleanupDecision, CleanupInput, evaluateCleanupEligibility(), addDaysToInstant()

### Community 154 - "ProcessFormalization"
Cohesion: 0.05
Nodes (44): Global Constraints, Plano de Implementação: Onda 1 — Estoque Bloqueado, Formalização, Economia e Usabilidade, Task 1: Migração SQL e Entidades de Domínio (Formalizações e Estoque Bloqueado), Task 2: Provisionamento Automático de Estoque Bloqueado pela Solicitação, Task 5: Fila de Veredito de Warley no Dashboard e Destaque de Economia no Portal do Gestor, Task 6: Segmentação de Estoque (Bloqueado, Pronto para Uso, Utilizado, % Liberado), Task 7: Ajustes Imediatos de Usabilidade (Botão Voltar, Visibilidade de Nova Solicitação e Termo Órgão), Task 8: Consolidação, Validação Geral e Empacotamento de Migrações (+36 more)

### Community 155 - "badge.tsx"
Cohesion: 0.50
Nodes (4): class-variance-authority@^0.7.1, class-variance-authority, Badge(), badgeVariants

### Community 157 - "react"
Cohesion: 0.16
Nodes (14): FixtureReady(), FixtureLayout(), react, CouncilsContent(), CouncilsPage(), metadata, CouncilContent(), CouncilPage() (+6 more)

### Community 159 - "next"
Cohesion: 0.12
Nodes (3): nextConfig, next, CouncilPickerProps

## Knowledge Gaps
- **1 isolated node(s):** `PATH`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1034 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **31 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ok()` connect `ok` to `purchases/service.ts`, `memory-repositories.ts`, `toFortalezaDate`, `InventoryService`, `meetings/service.ts`, `Contract`, `vitest`, `inventory/service.ts`, `SupabaseCouncilRepository`, `MaterialOrder`, `container.ts`, `PurchaseRequest`, `request-status.ts`, `compact-document-row.tsx`, `simple-table.tsx`, `reunioes/page.tsx`, `react`, `solicitacoes/page.tsx`, `result.ts`, `fail`, `solicitacoes/[id]/page.tsx`, `processes/service.ts`, `process-attachment-sheet.tsx`, `atas/service.ts`, `suppliers/service.ts`, `identity.ts`, `db.ts`, `notifications/service.ts`, `handler.ts`, `PageHeader`, `repositories.ts`, `can`, `AdministrativeProcess`, `formalizations/actions.ts`, `@supabase/supabase-js`, `groq.ts`, `estoque/page.tsx`, `processes.ts`, `identity/actions.ts`, `media-actions.ts`, `loadScreen`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **What connects `PATH` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `purchases/service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07474600870827286 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `relatorios/page.tsx`, `purchases/service.ts`, `toFortalezaDate`, `InventoryService`, `Contract`, `inventory/service.ts`, `MaterialOrder`, `NotificationRepository`, `request-status.ts`, `compact-document-row.tsx`, `package.json`, `simple-table.tsx`, `orders/actions.ts`, `processes.test.ts`, `plan-calendar.ts`, `Input`, `ProcessFormalization`, `process-view.tsx`, `solicitacoes/page.tsx`, `react`, `result.ts`, `navigation.ts`, `solicitacoes/[id]/page.tsx`, `process-attachment-sheet.tsx`, `process-view.tsx`, `atas/service.ts`, `extract-request/route.ts`, `report-download-grid.tsx`, `process-actions.tsx`, `check-supabase.mjs`, `processes-table.tsx`, `notifications/service.ts`, `request-template.ts`, `handler.ts`, `can`, `AdministrativeProcess`, `cnpj.ts`, `callback-server.mjs`, `process-history.ts`, `new-ata-form.tsx`, `ActionForm`, `import-pca-crcpi-2027.mjs`, `notification-destination.ts`, `material-order-dialog.tsx`, `pdf.ts`, `formalizations/actions.ts`, `time.ts`, `@supabase/supabase-js`, `groq.ts`, `detailed-charts.ts`, `estoque/page.tsx`, `ok`, `analysis.ts`, `agenda-board.test.tsx`, `media-actions.ts`, `pdf/route.ts`, `atas/extract-pdf/route.ts`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `memory-repositories.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.050724637681159424 - nodes in this community are weakly interconnected._
- **Why does `fail()` connect `fail` to `purchases/service.ts`, `memory-repositories.ts`, `toFortalezaDate`, `InventoryService`, `meetings/service.ts`, `Contract`, `vitest`, `inventory/service.ts`, `SupabaseCouncilRepository`, `MaterialOrder`, `container.ts`, `PurchaseRequest`, `request-status.ts`, `compact-document-row.tsx`, `reunioes/page.tsx`, `result.ts`, `solicitacoes/[id]/page.tsx`, `processes/service.ts`, `process-attachment-sheet.tsx`, `atas/service.ts`, `suppliers/service.ts`, `identity.ts`, `db.ts`, `notifications/service.ts`, `handler.ts`, `PageHeader`, `repositories.ts`, `can`, `AdministrativeProcess`, `runAction`, `formalizations/actions.ts`, `@supabase/supabase-js`, `groq.ts`, `processes.ts`, `identity/actions.ts`, `ok`, `media-actions.ts`, `loadScreen`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `InventoryService` be split into smaller, more focused modules?**
  _Cohesion score 0.13902439024390245 - nodes in this community are weakly interconnected._