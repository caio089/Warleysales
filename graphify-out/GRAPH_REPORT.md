# Graph Report - Warleysales  (2026-12-07)

## Corpus Check
- 620 files · ~297,410 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 2, .css 2, .example 1)

## Summary
- 3790 nodes · 13154 edges · 168 communities (135 shown, 33 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 463 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1f61b56f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- relatorios/page.tsx
- InMemoryAuditRepository
- ok
- detailed.ts
- container.ts
- vitest
- Contract
- purchases/service.test.ts
- inventory/service.ts
- atas/[id]/page.tsx
- ProcessFormalization
- unwrap
- anon
- notifications.ts
- Tarefas
- callback-app/app/layout.tsx
- purchases/service.ts
- public.receive_purchase_request
- transfers/schemas.ts
- compact-document-row.tsx
- package.json
- simple-table.tsx
- terms.ts
- Button
- getSession
- toIso
- plan-calendar.ts
- inventory/repository.ts
- navigation.ts
- Input
- Actor
- react
- public.profiles
- fail
- Result
- public.correct_purchase_request
- atas/service.ts
- callback-app/app/page.tsx
- public.receive_purchase_request
- governance-tab.tsx
- dependencies
- new-contract-form.tsx
- suppliers/service.ts
- runAction
- public.record_meeting_evidence
- extract-request/route.ts
- SupabaseProcessRepository
- filters.tsx
- apply_all.sql
- audit/service.ts
- check-supabase.mjs
- Services
- lucide-react
- data-table-logic.ts
- email-delivery.ts
- request-template.ts
- log
- .insert
- Arquitetura (estado atual da implementação)
- action-runner.ts
- createMemoryRepositories
- components.json
- file-upload.tsx
- Auditoria de desempenho do Warley
- RetentionRepository
- process-view.tsx
- order.ts
- compilerOptions
- toast-store.ts
- entry-sources.ts
- compilerOptions
- callback-server.mjs
- process-history.ts
- Design Spec: Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel"
- toDate
- notifications/service.ts
- documentation-tab.tsx
- ActionForm
- formalizations/actions.ts
- import-pca-crcpi-2027.mjs
- public.schedule_calendar_follow_up
- meetings/service.ts
- PDFReport
- Proposta funcional — página inicial Warley Gestão Operacional
- identity.ts
- scripts
- Especificação de Design: Vínculo Solicitação-Processo e Painel Rápido de Anexagem
- badge.tsx
- 2. Requisitos e Casos de Uso
- Arquitetura proposta
- Proposta de experiência simplificada
- formalizations/actions.ts
- time.ts
- formatDateTimeFortaleza
- 20261110000003_material_orders.sql
- server/session.ts
- @playwright/test
- cnpj.ts
- SupabasePurchaseRequestRepository
- groq.ts
- concorrencia.sh
- bundle-migrations.sh script
- vercel.json
- Fase 1 — Descoberta e Arquitetura (fonte da verdade)
- reunioes/page.tsx
- notification-destination.ts
- MaterialOrder
- Documento de Design Técnico: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria
- Documento de Design Técnico: Redesign Visual e Arquitetura em Abas da Página de Processos
- Global Constraints
- Plano de testes e validação UX
- readableCouncilIds
- briefing-card.tsx
- repositories.ts
- Execução local, deploy e backups
- meeting-ai/route.ts
- Global Constraints
- buttonVariants
- atas/extract-pdf/route.ts
- Validação realmente executada
- process-attachment-sheet.tsx
- Global Constraints
- Checklist de execução
- Execução dos blocos 1 e 2
- InMemoryNotificationRepository
- Pendências e limitações conhecidas
- cleanup-eligibility.ts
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
- can
- SupabaseDocumentRepository
- inventory/actions.ts
- processes.ts
- RepositoryAlertSource
- next
- atas.ts
- processes.test.ts
- identity/actions.ts

## God Nodes (most connected - your core abstractions)
1. `ok()` - 302 edges
2. `fail()` - 233 edges
3. `Result` - 207 edges
4. `Actor` - 135 edges
5. `next` - 121 edges
6. `vitest` - 116 edges
7. `react` - 98 edges
8. `runAction()` - 87 edges
9. `can()` - 83 edges
10. `unwrap()` - 80 edges

## Surprising Connections (you probably didn't know these)
- `Task 4: Ajustar Alinhamento do Formulário em `FormalizationCard` e Criar Aba 2 (`ContractingTab`)` --references--> `FormalizationCard()`  [INFERRED]
  docs/superpowers/plans/2026-11-11-process-page-redesign.md → src/app/(app)/processos/[id]/formalization-card.tsx
- `Task 3: Orquestração na Criação de Solicitação (`createProcess`)` --references--> `ProcessService`  [INFERRED]
  docs/superpowers/plans/2026-11-10-solicitacao-processo-anexagem.md → src/modules/processes/service.ts
- `Task 2: Provisionamento Automático de Estoque Bloqueado pela Solicitação` --references--> `InventoryService`  [INFERRED]
  docs/superpowers/plans/2026-11-10-onda1-estoque-formalizacao-economia.md → src/modules/inventory/service.ts
- `Task 6: Segmentação de Estoque (Bloqueado, Pronto para Uso, Utilizado, % Liberado)` --references--> `InventoryService`  [INFERRED]
  docs/superpowers/plans/2026-11-10-onda1-estoque-formalizacao-economia.md → src/modules/inventory/service.ts
- `Task 5: Trilha de Auditoria Multidimensional (Filtros Avançados no Serviço e Adapters)` --references--> `AuditFilter`  [INFERRED]
  docs/superpowers/plans/2026-11-10-onda2-pedidos-justificativas-auditoria.md → src/modules/audit/schemas.ts

## Import Cycles
- None detected.

## Communities (168 total, 33 thin omitted)

### Community 0 - "relatorios/page.tsx"
Cohesion: 0.07
Nodes (43): BigStat(), ChartCard(), HomeOverview(), HomeOverviewProps, PROCESS_BAR, PROCESS_LABEL, baseAtas, baseContracts (+35 more)

### Community 1 - "InMemoryAuditRepository"
Cohesion: 0.13
Nodes (24): InMemoryAtaRepository, activeAta(), manager(), setup(), InMemoryAuditRepository, AuditService, InMemoryContractRepository, FailingRepository (+16 more)

### Community 2 - "ok"
Cohesion: 0.09
Nodes (18): Global Constraints, Plano de Implementação: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria, Task 1: Migração SQL e Modelo de Domínio de Pedidos de Materiais (`material_orders`), Task 2: Serviços de Domínio e Repositórios de Pedidos de Materiais, Task 3: Server Actions e Interfaces de Pedidos no Portal do Órgão e Fila de Warley, Task 5: Trilha de Auditoria Multidimensional (Filtros Avançados no Serviço e Adapters), Task 6: Reformulação da Página de Relatórios e Tela de Auditoria com Abas e Filtros, Task 7: Consolidação Geral, `db:bundle`, `db:check`, Testes 100% e Build (+10 more)

### Community 3 - "detailed.ts"
Cohesion: 0.22
Nodes (15): auditEvents(), buildDetailedReport(), date(), DetailedFilter, DetailedKind, first(), kinds, parseDetailedFilter() (+7 more)

### Community 4 - "container.ts"
Cohesion: 0.10
Nodes (23): 6. Estratégia de Testes, AtaView, AuditRecorder, ContractView, DocumentRepository, StoragePort, FormalizationRepository, SavingsSummary (+15 more)

### Community 5 - "vitest"
Cohesion: 0.10
Nodes (35): vitest, loadLookupsMock, loadScreenMock, loadScreenMock, loadLookupsMock, loadScreenMock, { loadScreenMock, loadLookupsMock }, declared() (+27 more)

### Community 6 - "Contract"
Cohesion: 0.12
Nodes (12): ContractRepository, addAmendmentSchema, closeContractSchema, Contract, ContractAtaItem, createContractSchema, linkContractProcessSchema, ContractRow (+4 more)

### Community 7 - "purchases/service.test.ts"
Cohesion: 0.11
Nodes (12): InMemoryDocumentRepository, createProcessWithProgress(), Ctx, PDF, InMemoryProcessRepository, InMemoryPurchaseRequestRepository, approver(), ataItem() (+4 more)

### Community 8 - "inventory/service.ts"
Cohesion: 0.16
Nodes (30): none, classifyStockLevel(), CRITICAL_RATIO, reconciliationDifference(), StockLevel, stockLevelLabel, applyMovement(), availableOf() (+22 more)

### Community 9 - "atas/[id]/page.tsx"
Cohesion: 0.18
Nodes (14): AtaBalancePanel(), buildAtaBalanceRows(), AtaPage(), Content(), metadata, Content(), ContractPage(), metadata (+6 more)

### Community 10 - "ProcessFormalization"
Cohesion: 0.05
Nodes (57): branding(), download(), GET(), calculateSavings(), contractedItemSchema, FormalizationStatus, formalizationStatuses, formalizationStatusSchema (+49 more)

### Community 11 - "unwrap"
Cohesion: 0.15
Nodes (4): MembershipRecord, SupabaseMembershipRepository, SupabaseRetentionRepository, unwrap()

### Community 12 - "anon"
Cohesion: 0.06
Nodes (35): contract_receipt_line_integrity, private.business_error(), private.check_contract_ata_process(), private.check_contract_receipt_line(), public.append_commitment_event(), public.apply_stock_mutation(), public.approve_purchase_request(), public.ata_items (+27 more)

### Community 13 - "notifications.ts"
Cohesion: 0.24
Nodes (7): AlertEntityType, AlertMilestone, AlertSource, NotificationRepository, AppNotification, ExpiringItem, NotificationRow

### Community 14 - "Tarefas"
Cohesion: 0.06
Nodes (31): Ordem e checkpoints, Regras, Roadmap de implementação, Tarefas, UX-01 — Verificar isolamento E2E existente, UX-02 — Tornar compra/recebimento íntegros, UX-03 — Verificar policy e guards por serviço, UX-04 — Corrigir ajuste e linhas de solicitação (+23 more)

### Community 16 - "purchases/service.ts"
Cohesion: 0.08
Nodes (32): changeProcessStatus(), PurchaseRequest, PurchaseRequestEvent, RequestStatus, applyReceipt(), ReceiptItemResult, ReceiptItemState, ReceiptLine (+24 more)

### Community 17 - "public.receive_purchase_request"
Cohesion: 0.04
Nodes (50): public.append_commitment_event(), public.apply_stock_mutation(), public.save_ata(), public.save_contract(), public.save_transfer(), trg_ata_commitments_immutable, trg_ata_extensions_immutable, trg_contract_amendments_immutable (+42 more)

### Community 18 - "transfers/schemas.ts"
Cohesion: 0.16
Nodes (15): changeTransferStatus(), HOLDS_RESERVATION, receiveEffect(), stockEffectFor(), TRANSFER_TRANSITIONS, TransferStatus, TransferStockEffect, TransferRepository (+7 more)

### Community 19 - "compact-document-row.tsx"
Cohesion: 0.09
Nodes (45): Task 2: Interface de Artefatos Adicionais no Drawer e na Página do Processo, Task 6: Painel Lateral (*Sheet*) de Anexagem Rápida em `/processos`, 4.3. Componente `ProcessAttachmentSheet` em `/processos`, ArchiveDocumentButton(), CompactDocumentFile, CompactDocumentRow(), handleDownload(), handleFileSelected() (+37 more)

### Community 20 - "package.json"
Cohesion: 0.12
Nodes (22): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.4.6, tailwindcss@^4, @tailwindcss/turbopack@^4, @types/node@^22.20.5, @types/react@^19 (+14 more)

### Community 21 - "simple-table.tsx"
Cohesion: 0.06
Nodes (55): weekdays, DICTS, MeetingsOverview(), PanelShell(), ProcessesOverview(), RequestsOverview(), Row(), RowLink (+47 more)

### Community 22 - "terms.ts"
Cohesion: 0.25
Nodes (12): AtaExtension, ExtensionRequest, original, addAmendment(), AmendmentInput, ContractAmendment, ContractTerms, currentTerms() (+4 more)

### Community 23 - "Button"
Cohesion: 0.08
Nodes (31): cn@^0.5.2, @base-ui/react, cn, react-dom, FormalizationQueue(), handleQuickHomologate(), FormalizationQueueProps, INSTRUMENT_LABELS (+23 more)

### Community 24 - "getSession"
Cohesion: 0.26
Nodes (11): pdf-lib, GET(), GET(), GET(), Home(), RedirectHome(), DetailedReport, clean() (+3 more)

### Community 25 - "toIso"
Cohesion: 0.17
Nodes (5): SupabaseNotificationRepository, toNotification(), toDateOrNull(), toIso(), SupabaseJobRunRepository

### Community 26 - "plan-calendar.ts"
Cohesion: 0.06
Nodes (49): MonthDialog(), MonthDialogProps, citedInstruments(), expiryFromText(), guardNatureza(), identifyPlanDate(), joinedNotes(), MONTH_NAME (+41 more)

### Community 27 - "inventory/repository.ts"
Cohesion: 0.14
Nodes (17): MovementType, InventoryRepository, keyOf(), StockKey, StockMutation, StockRow, StockState, createMaterialSchema (+9 more)

### Community 28 - "navigation.ts"
Cohesion: 0.07
Nodes (38): Global Constraints, Plano de Implementação: Onda 3 — Documentos Adicionais nos Processos, Centralização da Navegação e UI de Reuniões, Task 3: Centralização do Módulo Acompanhamento na Navegação Lateral, Task 4: Modernização de UI/UX do Módulo de Reuniões, Task 5: Consolidação Geral, `db:bundle`, `db:check`, Testes 100% e Build, NavigationFixture(), AuthenticatedShell(), AppLayout() (+30 more)

### Community 29 - "Input"
Cohesion: 0.09
Nodes (33): CurrencyFixture(), AtaMaterialLine, AtaMaterialsValues(), buildDrafts(), parseMoney(), ProductField(), ProductFieldProps, exactProduct() (+25 more)

### Community 30 - "Actor"
Cohesion: 0.19
Nodes (5): changeRequestStatus(), PurchaseRequestRepository, PurchaseRequest, PurchaseRequestService, Actor

### Community 31 - "react"
Cohesion: 0.10
Nodes (65): AuditPage(), AuditPageProps, Content(), metadata, one(), Content(), RetentionPage(), Content() (+57 more)

### Community 32 - "public.profiles"
Cohesion: 0.11
Nodes (33): public.administrative_processes, public.ata_allocations, public.ata_commitments, public.ata_extensions, public.ata_items, public.attachments, public.contract_amendments, public.contracts (+25 more)

### Community 33 - "fail"
Cohesion: 0.17
Nodes (5): DocumentService, MeetingService, guard(), fail(), parseInput()

### Community 34 - "Result"
Cohesion: 0.11
Nodes (10): Task 4: Justificativa Obrigatória para Encerramento Incompleto (< 100%), Task 2: Geração Automática do Próximo Número de Processo (`nextSequence`), 3.3. Repositório e Camada de Domínio, isVisibleAttachment(), formatProcessNumber(), parseProcessNumber(), AdministrativeProcess, ProcessService (+2 more)

### Community 35 - "public.correct_purchase_request"
Cohesion: 0.06
Nodes (25): trg_audit_logs_immutable, idx_administrative_processes_created_by, idx_audit_logs_actor_id, public.v_process_progress, notifications_pending_email_idx, public.record_notification_email_failure(), public.correct_purchase_request(), public.set_process_estimated_value() (+17 more)

### Community 36 - "atas/service.ts"
Cohesion: 0.10
Nodes (22): AtaBalance, CommitmentEvent, CommitmentEventType, CommitRequest, computeAtaBalance(), CouncilAllocation, validateAllocations(), validateCommitment() (+14 more)

### Community 37 - "callback-app/app/page.tsx"
Cohesion: 0.16
Nodes (15): ComponentShowcase(), fixtureOrder, props, rows, MeetingDialog(), MeetingDialogProps, Sheet(), SheetClose() (+7 more)

### Community 38 - "public.receive_purchase_request"
Cohesion: 0.06
Nodes (26): public.save_purchase_request(), idx_purchase_request_events_actor_id, idx_purchase_request_items_ata_item_id, idx_purchase_request_items_material_id, idx_purchase_requests_created_by, private.next_request_event_position(), public.cancel_purchase_request(), idx_purchase_requests_process_id (+18 more)

### Community 39 - "governance-tab.tsx"
Cohesion: 0.28
Nodes (9): ProcessActions(), ProcessActionsProps, GovernanceTab(), GovernanceTabProps, BASE_PROPS, PROCESS_TRANSITIONS, ProcessStatus, ProcessRow (+1 more)

### Community 40 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, @base-ui/react@^1.9.0, gsap@^3.15.0, @gsap/react@^2.1.2, lucide-react@^1.66.0, next@16.4.6, pdf-lib@^1.17.1, react@19.3.0 (+10 more)

### Community 41 - "new-contract-form.tsx"
Cohesion: 0.08
Nodes (38): AtaValidityField(), applyStart(), onBrChange(), firstDayOfMonth(), QuickDateButton(), validStartDateFromInput(), matchPdfItems(), NewAtaForm() (+30 more)

### Community 42 - "suppliers/service.ts"
Cohesion: 0.17
Nodes (6): SupplierRepository, createSupplierSchema, Supplier, supplierFields, updateSupplierSchema, SupplierService

### Community 43 - "runAction"
Cohesion: 0.11
Nodes (32): ataStepFormAction(), createAtaFormAction(), linkAtaProcessFormAction(), optionalId(), processReturnPath(), readProcessItems(), setAllocationsFormAction(), toNumber() (+24 more)

### Community 44 - "public.record_meeting_evidence"
Cohesion: 0.14
Nodes (16): public.save_meeting(), idx_meeting_action_items_meeting_id, idx_meeting_action_items_responsible_id, idx_meetings_created_by, idx_meetings_minutes_registered_by, keep_meeting_task_completion, private.keep_meeting_task_completion(), public.meeting_attendance (+8 more)

### Community 45 - "extract-request/route.ts"
Cohesion: 0.15
Nodes (16): mammoth@^1.13.0, mammoth, xlsx, POST(), detectRequestDocument(), extractRequestDocumentText(), extractSpreadsheetText(), extractWordText() (+8 more)

### Community 46 - "SupabaseProcessRepository"
Cohesion: 0.29
Nodes (5): snapshotToJson(), SupabaseProcessRepository, toProcess(), toProcessChanges(), toIsoOrNull()

### Community 47 - "filters.tsx"
Cohesion: 0.21
Nodes (11): 5. Componentes existentes a reutilizar e mudanças propostas, DashboardFilters(), DashboardFiltersProps, FOCUS_OPTIONS, hrefFor(), DASHBOARD_FOCUS, DashboardFocus, first() (+3 more)

### Community 48 - "apply_all.sql"
Cohesion: 0.03
Nodes (128): administrative_processes_responsible_id_idx, administrative_processes_responsible_membership, calendar_appointments_scope_date_idx, check_staff_membership, contract_ata_items_ata_item_id_idx, contract_ata_items_contract_id_idx, contract_ata_process_insert, contract_ata_process_update (+120 more)

### Community 49 - "audit/service.ts"
Cohesion: 0.18
Nodes (10): AuditRepository, parseDateRange(), AuditEntry, AuditFilter, AuditResult, NewAuditEntry, AuditRow, parseDateRange() (+2 more)

### Community 50 - "check-supabase.mjs"
Cohesion: 0.22
Nodes (7): admin, anon, bucket, env, opts, results, TABLES

### Community 51 - "Services"
Cohesion: 0.13
Nodes (8): Contratos de serviço, ContractService, CouncilService, NotificationService, ReportService, TransferService, createServices(), Services

### Community 52 - "lucide-react"
Cohesion: 0.17
Nodes (14): lucide-react, CalendarOrgFilter(), CalendarOrgFilterProps, hrefFor(), CalendarReportPanel(), CalendarReportPanelProps, CalendarioPage(), Content() (+6 more)

### Community 53 - "data-table-logic.ts"
Cohesion: 0.09
Nodes (42): columns, Kind, kinds, processRows, RouteFixture(), rows, titles, ProcessesTable() (+34 more)

### Community 54 - "email-delivery.ts"
Cohesion: 0.19
Nodes (6): digestMessage(), dispatchNotificationEmails(), EmailDispatchSummary, EmailMessage, EmailSender, groupByRecipient()

### Community 55 - "request-template.ts"
Cohesion: 0.16
Nodes (19): GET(), buildRequestExcelTemplate(), buildRequestWordTemplate(), escapeXml(), htmlTablesToMatrices(), ITEM_ALIASES, matchAlias(), normalizeHeader() (+11 more)

### Community 56 - "log"
Cohesion: 0.12
Nodes (16): GET, GET, GET, isCronAuthorized(), createCronHandler(), CronHandlerOptions, createResendSender(), isSupabaseConfigured() (+8 more)

### Community 57 - ".insert"
Cohesion: 0.11
Nodes (3): InMemoryMeetingRepository, InMemoryTransferRepository, setup()

### Community 58 - "Arquitetura (estado atual da implementação)"
Cohesion: 0.29
Nodes (6): Arquitetura (estado atual da implementação), Banco: privilégios e schema `private`, Concorrência e atomicidade, Jobs (Vercel Cron), Sessão e autenticação, Visão geral

### Community 59 - "action-runner.ts"
Cohesion: 0.12
Nodes (26): @supabase/supabase-js, zod, provisionCouncilAccess(), schema, { createUser }, submit(), meetingReviewAction(), markNotificationReadFormAction() (+18 more)

### Community 60 - "createMemoryRepositories"
Cohesion: 0.09
Nodes (6): InMemoryStorage, InMemoryCouncilRepository, InMemoryMembershipRepository, StaffCategory, InMemorySupplierRepository, createMemoryRepositories()

### Community 61 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 62 - "file-upload.tsx"
Cohesion: 0.16
Nodes (16): sanitizeFileName(), SIGNATURES, startsWith(), pdf, ValidatedFile, validateUpload(), PreparedUpload, uploadDocumentSchema (+8 more)

### Community 63 - "Auditoria de desempenho do Warley"
Cohesion: 0.12
Nodes (12): Arquitetura e caminho dos dados, Auditoria de desempenho do Warley, Diagnóstico executivo, Frontend, API e banco, Gargalos priorizados, IA, Implementação posterior à auditoria, Matriz de regressão (+4 more)

### Community 64 - "RetentionRepository"
Cohesion: 0.17
Nodes (6): InMemoryRetentionRepository, RetentionRepository, CleanupRun, RetentionAuthorization, RetentionHold, HoldRow

### Community 65 - "process-view.tsx"
Cohesion: 0.07
Nodes (53): AtaBalanceRow, auctionLabel(), FormalizationCard(), FormalizationCardProps, FormalizationSupplier, formatAuctionDate(), INSTRUMENT_LABELS, BASE_FORMALIZATION (+45 more)

### Community 66 - "order.ts"
Cohesion: 0.11
Nodes (18): Global Constraints, Plano de Implementação: Onda 1 — Estoque Bloqueado, Formalização, Economia e Usabilidade, Task 1: Migração SQL e Entidades de Domínio (Formalizações e Estoque Bloqueado), Task 2: Provisionamento Automático de Estoque Bloqueado pela Solicitação, Task 5: Fila de Veredito de Warley no Dashboard e Destaque de Economia no Portal do Gestor, Task 6: Segmentação de Estoque (Bloqueado, Pronto para Uso, Utilizado, % Liberado), Task 7: Ajustes Imediatos de Usabilidade (Botão Voltar, Visibilidade de Nova Solicitação e Termo Órgão), Task 8: Consolidação, Validação Geral e Empacotamento de Migrações (+10 more)

### Community 67 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 68 - "toast-store.ts"
Cohesion: 0.19
Nodes (11): geistMono, jakarta, metadata, RootLayout(), dismissToast(), emit(), showToast(), ToastKind (+3 more)

### Community 69 - "entry-sources.ts"
Cohesion: 0.35
Nodes (11): buildStockEntrySources(), RECEIVABLE, StockEntryItem, assertContractAllowsReceive(), assertReceiveLinesWithinContract(), contractedQuantityByAtaItem(), ContractForReceiveGate, maxReceivableAgainstContract() (+3 more)

### Community 70 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 71 - "callback-server.mjs"
Cohesion: 0.12
Nodes (10): nextConfig, repoRoot, app, auth, authState, build, handle, require (+2 more)

### Community 72 - "process-history.ts"
Cohesion: 0.16
Nodes (14): buildProcessHistory(), DOCUMENT_LABEL, documentPlacementDates(), documentTypeLabel(), ProcessHistoryInput, REQUEST_EVENT_TITLE, toIso(), ADDITIONAL_DOCUMENT_TYPE_CODES (+6 more)

### Community 73 - "Design Spec: Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel""
Cohesion: 0.11
Nodes (17): 1. Contexto e Problema, 2. Objetivos e Não-Objetivos, 3.1. Topo & Briefing Executivo de IA, 3.2. Régua de Métricas Estratégicas (4 KPIs Mestres), 3.3. Grid Balanceado em 2 Colunas (50 / 50), 3.4. Rodapé Limpo, 3. Especificação Detalhada da Página "Visão Geral" (`/dashboard`), 4.1. Topo & Barra de Atalhos Rápidos (+9 more)

### Community 74 - "toDate"
Cohesion: 0.16
Nodes (7): toAta(), SupabaseInventoryRepository, toMovement(), SupabaseTransferRepository, toTransfer(), toDate(), toNumber()

### Community 75 - "notifications/service.ts"
Cohesion: 0.31
Nodes (9): ALERT_MILESTONES, AlertCandidate, dedupKey(), DueAlert, reachedMilestone(), selectDueAlerts(), AlertRunSummary, markReadSchema (+1 more)

### Community 76 - "documentation-tab.tsx"
Cohesion: 0.13
Nodes (20): buildInitialDrafts(), PriceResearchForm(), PriceResearchSummary(), DocumentationTabProps, isActiveDoc(), isArchivedDoc(), MANDATORY_DOCUMENT_CODES, MANDATORY_DOCUMENTS (+12 more)

### Community 77 - "ActionForm"
Cohesion: 0.06
Nodes (63): Option, RetentionForms(), MembershipForms(), Option, ProvisionCouncilForm(), StaffCategoryForm(), MarkReadForm(), EditCouncilForm() (+55 more)

### Community 78 - "formalizations/actions.ts"
Cohesion: 0.36
Nodes (12): on_auth_user_created, private.has_council_access(), private.has_council_role(), private.is_central_admin(), public.audit_logs, public.council_memberships, public.councils, public.handle_new_user() (+4 more)

### Community 79 - "import-pca-crcpi-2027.mjs"
Cohesion: 0.08
Nodes (40): assertOk(), buildNote(), cleanText(), contractingForm(), groupLabel(), loadEnv(), main(), moneyBr() (+32 more)

### Community 80 - "public.schedule_calendar_follow_up"
Cohesion: 0.31
Nodes (4): calendar_appointments_root_idx, calendar_appointments_source_idx, calendar_appointments_source_root_unique, public.schedule_calendar_follow_up()

### Community 81 - "meetings/service.ts"
Cohesion: 0.17
Nodes (14): changeMeetingStatus(), MEETING_TRANSITIONS, MeetingStatus, MeetingRepository, ActionItem, actionItemSchema, changeMeetingStatusSchema, Meeting (+6 more)

### Community 83 - "Proposta funcional — página inicial Warley Gestão Operacional"
Cohesion: 0.13
Nodes (14): 1. Diagnóstico da página atual, 2. Hierarquia proposta, 3. Wireframe detalhado, 4. Fluxos de acesso rápido, 7. Plano incremental, 8. Critérios de validação, Decisões para aprovação, Estoque e materiais (+6 more)

### Community 84 - "identity.ts"
Cohesion: 0.24
Nodes (8): CouncilRow, MembershipRow, SupabaseCouncilRepository, toCouncil(), toRow(), isUniqueViolation(), CouncilRole, Membership

### Community 85 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, db:bundle, db:check, db:seed-demo, dev, e2e, lint (+3 more)

### Community 86 - "Especificação de Design: Vínculo Solicitação-Processo e Painel Rápido de Anexagem"
Cohesion: 0.13
Nodes (14): 1. Visão Geral e Contexto, 2. Requisitos e Casos de Uso, 3.1. Banco de Dados (PostgreSQL / Supabase), 3.2. Sequenciamento de Processos (`nextProcessNumber`), 3. Arquitetura e Modelo de Dados, 4.1. Formulário em `/solicitacoes/nova`, 4.2. Card em `/solicitacoes/[id]`, 4. Design de Interface (UI/UX) (+6 more)

### Community 87 - "badge.tsx"
Cohesion: 0.50
Nodes (4): class-variance-authority@^0.7.1, class-variance-authority, Badge(), badgeVariants

### Community 88 - "2. Requisitos e Casos de Uso"
Cohesion: 0.14
Nodes (13): 1. Visão Geral e Objetivos, 2. Requisitos e Casos de Uso, 3.1. Migração PostgreSQL / Supabase, 3. Modelo de Dados e Arquitetura, 4. Segurança, Permissões e Auditoria, 5. Estratégia de Testes, Especificação de Design: Onda 1 — Estoque Bloqueado, Formalização, Economia e Usabilidade, UC-01: Registro do Valor Estimado e Bloqueio de Estoque (+5 more)

### Community 89 - "Arquitetura proposta"
Cohesion: 0.11
Nodes (18): 6. Valores, estados e mensagens: salvaguardas, Arquitetura proposta, Ações e integridade, Consultas, atualização e performance, Estados explícitos, Estrutura lógica existente a preservar, Formulários e acessibilidade, Indicadores e domínios (+10 more)

### Community 90 - "Proposta de experiência simplificada"
Cohesion: 0.14
Nodes (13): Decisões pendentes e salvaguardas, Diagnóstico, Exemplos de tela, Fluxos atuais versus proposta, Início proposto, Menu proposto, Nomes recomendados, Objetivo e limites (+5 more)

### Community 91 - "formalizations/actions.ts"
Cohesion: 0.31
Nodes (8): Task 4: Card de Formalização no Processo e Cálculo de Economia em Tempo Real, Escopo e confiança, UX-16 — Baseline de testes e tipagem, assertInstrumentsLinked(), parseMoney(), rejectFormalizationAction(), submitFormalizationFormAction(), mockRunAction

### Community 92 - "time.ts"
Cohesion: 0.08
Nodes (42): AgendaBoard(), dateLabel(), FormState, hours, monthLabel(), MonthPlan, Option, Person (+34 more)

### Community 93 - "formatDateTimeFortaleza"
Cohesion: 0.18
Nodes (20): Task 3: Reestruturação da Visão Geral em 4 KPIs Mestres e Grid 2 Colunas Balanceadas, PendingApprovalItem, DashboardContent(), DashboardHeading(), DashboardPage(), metadata, one(), quickActions (+12 more)

### Community 94 - "20261110000003_material_orders.sql"
Cohesion: 0.42
Nodes (8): idx_material_order_items_material, idx_material_order_items_order, idx_material_orders_council, idx_material_orders_created_at, idx_material_orders_requested_by, idx_material_orders_status, public.material_order_items, public.material_orders

### Community 95 - "server/session.ts"
Cohesion: 0.09
Nodes (23): Conclusões classificadas e prioridade revisada, Diagnóstico validado de UX, Fase 0 — capacidade e resultados finais, Limites e cobertura, Sistema e limites, Escopo e leitura das evidências, Fluxos atuais e ideais, Fluxos por módulo e rota (+15 more)

### Community 96 - "@playwright/test"
Cohesion: 0.09
Nodes (14): evidence, routes, sanitizeText(), sanitizeUrl(), destinations, @playwright/test@^1.65.1, envFiles, envNames (+6 more)

### Community 97 - "cnpj.ts"
Cohesion: 0.73
Nodes (4): checkDigit(), formatCnpj(), isValidCnpj(), onlyDigits()

### Community 98 - "SupabasePurchaseRequestRepository"
Cohesion: 0.14
Nodes (7): SupabaseMeetingRepository, toMeeting(), toPayload(), SupabasePurchaseRequestRepository, toPayload(), toRequest(), callRpc()

### Community 99 - "groq.ts"
Cohesion: 0.18
Nodes (17): BRIEFING_SYSTEM_PROMPT, briefingSchema, briefingUsesOnlyKnownNumbers(), buildBriefingFacts(), coerceBriefing(), extractJsonObjects(), OperationalBriefing, parseBriefingText() (+9 more)

### Community 100 - "concorrencia.sh"
Cohesion: 0.60
Nodes (4): PATH, reserve_client(), send_entry(), concorrencia.sh script

### Community 110 - "Fase 1 — Descoberta e Arquitetura (fonte da verdade)"
Cohesion: 0.17
Nodes (11): 10. Riscos, 1. Regras confirmadas (imutáveis sem decisão do usuário), 2. Decisões pendentes (bloqueios reais), 3. Hipóteses técnicas (documentadas), 4. Mapa de arquitetura, 5. Modelo relacional (núcleo, refinado), 6. Matriz de permissões (resumo), 7. Máquinas de estado (+3 more)

### Community 111 - "reunioes/page.tsx"
Cohesion: 0.24
Nodes (9): AttachmentRow, detailHref(), MeetingCard(), MeetingsPage(), meetingStatus(), metadata, Option, Query (+1 more)

### Community 112 - "notification-destination.ts"
Cohesion: 0.36
Nodes (7): Lookup, notificationDestination(), NotificationReference, notificationResourceKey(), resolveNotificationDestinations(), ata, contract

### Community 113 - "MaterialOrder"
Cohesion: 0.05
Nodes (46): CouncilWorkspaceProps, handleApprove(), handleConfirmReject(), AvailableStockItem, MaterialOrderDialog(), MaterialOrderDialogProps, MaterialOrderForm(), handleSubmit() (+38 more)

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

### Community 118 - "readableCouncilIds"
Cohesion: 0.13
Nodes (9): Task 3: Serviço de Formalização e Veredito de Warley (`FormalizationService`), 3.2. Serviços e Ações, FormalizationService, authorize(), PermissionAction, readableCouncilIds(), admin, Role (+1 more)

### Community 119 - "briefing-card.tsx"
Cohesion: 0.39
Nodes (6): BriefingCard(), BriefingFallback(), BriefingFacts, BriefingInsight, generateBriefing(), OperationalSummary

### Community 121 - "Execução local, deploy e backups"
Cohesion: 0.25
Nodes (7): Aplicar o banco (migrations 0001–0007 + seed + bucket), Backups, Deploy (Vercel + Supabase), Execução local, deploy e backups, Local sem Docker (validação do SQL), Primeiro acesso (cadastro somente por convite, P7), Projeto Supabase e variáveis (estado real)

### Community 122 - "meeting-ai/route.ts"
Cohesion: 0.23
Nodes (12): draftSchema, GET(), maxDuration, saveAudio(), work(), confirmMeetingAudioAction(), managedMeeting(), prepareMeetingAudioAction() (+4 more)

### Community 123 - "Global Constraints"
Cohesion: 0.22
Nodes (8): Global Constraints, Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel" Implementation Plan, Task 1: Refatoração do componente compartilhado `KpiCard`, Task 2: Redesign Executivo do Briefing de IA (`BriefingCard`), Task 4: Refatoração da Barra de Atalhos Rápidos do Meu Painel (`ActionHub`), Task 5: Modal de Agendamento de Reuniões no Meu Painel (`MeetingDialog`), Task 6: Reestruturação do Meu Painel em 4 KPIs e Grid 2 Colunas Balanceadas, Task 7: Verificação Integrada de Qualidade (Testes, Typecheck e Build)

### Community 124 - "buttonVariants"
Cohesion: 0.19
Nodes (15): CouncilsContent(), CouncilsPage(), metadata, CouncilContent(), CouncilPage(), metadata, metadata, ProfilePage() (+7 more)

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

### Community 133 - "Pendências e limitações conhecidas"
Cohesion: 0.33
Nodes (5): Decisões do usuário ainda abertas, Limitações de projeto, O que depende do usuário, Pendências e limitações conhecidas, Validação (ver `07-validacao-executada.md`)

### Community 134 - "cleanup-eligibility.ts"
Cohesion: 0.40
Nodes (5): CLEANUP_WAIT_DAYS, CleanupDecision, CleanupInput, evaluateCleanupEligibility(), addDaysToInstant()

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

### Community 150 - "can"
Cohesion: 0.11
Nodes (13): CouncilRepository, MembershipRepository, Council, ProfileSummary, assignMembershipSchema, councilFields, createCouncilSchema, MembershipDirectory (+5 more)

### Community 152 - "inventory/actions.ts"
Cohesion: 0.57
Nodes (6): createMaterialFormAction(), done(), readMovementLines(), registerMovementFormAction(), setMinimumFormAction(), toNumber()

### Community 153 - "processes.ts"
Cohesion: 0.22
Nodes (16): AttachmentForProgress, Attachment, attachmentIdSchema, prepareUploadSchema, CompletionState, CompletionTransition, DocumentalSnapshot, DocumentTypeCode (+8 more)

### Community 157 - "next"
Cohesion: 0.06
Nodes (37): nextConfig, next, react, AdministrationPage(), Content(), LINKS, metadata, ACTION_LABEL (+29 more)

### Community 161 - "atas.ts"
Cohesion: 0.12
Nodes (13): AtaStatus, AtaRow, CommitmentRow, SupabaseAtaRepository, toCommitment(), toPayload(), BUSINESS_CODES, BusinessCode (+5 more)

### Community 181 - "processes.test.ts"
Cohesion: 0.19
Nodes (12): Task 1: Migração SQL e Modelo de Domínio para Artefatos Adicionais (`OUTRO`), refreshCompletion(), buildSnapshot(), CompletionEvent, effectiveProgressPercent(), reevaluateCompletion(), DOCUMENT_TYPE_CODES, allSeven() (+4 more)

### Community 197 - "identity/actions.ts"
Cohesion: 0.16
Nodes (12): credentialsSchema, emailSchema, homeForCurrentUser(), newPasswordSchema, requestPasswordRecoveryAction(), signInAction(), signOutAction(), updatePasswordAction() (+4 more)

## Knowledge Gaps
- **1 isolated node(s):** `PATH`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1018 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **33 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ok()` connect `ok` to `relatorios/page.tsx`, `detailed.ts`, `container.ts`, `vitest`, `purchases/service.test.ts`, `inventory/service.ts`, `atas/[id]/page.tsx`, `purchases/service.ts`, `transfers/schemas.ts`, `compact-document-row.tsx`, `simple-table.tsx`, `terms.ts`, `can`, `Button`, `processes.ts`, `inventory/repository.ts`, `next`, `Actor`, `react`, `fail`, `Result`, `atas.ts`, `atas/service.ts`, `new-contract-form.tsx`, `suppliers/service.ts`, `SupabaseProcessRepository`, `audit/service.ts`, `Services`, `lucide-react`, `action-runner.ts`, `file-upload.tsx`, `order.ts`, `entry-sources.ts`, `identity/actions.ts`, `notifications/service.ts`, `ActionForm`, `meetings/service.ts`, `identity.ts`, `formalizations/actions.ts`, `time.ts`, `formatDateTimeFortaleza`, `groq.ts`, `reunioes/page.tsx`, `readableCouncilIds`, `meeting-ai/route.ts`, `buttonVariants`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **What connects `PATH` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `relatorios/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06599326599326599 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `relatorios/page.tsx`, `InMemoryAuditRepository`, `ok`, `detailed.ts`, `container.ts`, `purchases/service.test.ts`, `inventory/service.ts`, `atas/[id]/page.tsx`, `ProcessFormalization`, `purchases/service.ts`, `transfers/schemas.ts`, `compact-document-row.tsx`, `package.json`, `simple-table.tsx`, `terms.ts`, `Button`, `getSession`, `plan-calendar.ts`, `navigation.ts`, `Input`, `next`, `atas/service.ts`, `callback-app/app/page.tsx`, `governance-tab.tsx`, `new-contract-form.tsx`, `extract-request/route.ts`, `lucide-react`, `processes.test.ts`, `email-delivery.ts`, `request-template.ts`, `log`, `data-table-logic.ts`, `action-runner.ts`, `file-upload.tsx`, `process-view.tsx`, `entry-sources.ts`, `callback-server.mjs`, `process-history.ts`, `notifications/service.ts`, `documentation-tab.tsx`, `ActionForm`, `import-pca-crcpi-2027.mjs`, `formalizations/actions.ts`, `time.ts`, `formatDateTimeFortaleza`, `server/session.ts`, `cnpj.ts`, `groq.ts`, `notification-destination.ts`, `MaterialOrder`, `readableCouncilIds`, `briefing-card.tsx`, `meeting-ai/route.ts`, `buttonVariants`, `atas/extract-pdf/route.ts`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `InMemoryAuditRepository` be split into smaller, more focused modules?**
  _Cohesion score 0.12685560053981107 - nodes in this community are weakly interconnected._
- **Why does `fail()` connect `fail` to `relatorios/page.tsx`, `ok`, `detailed.ts`, `container.ts`, `vitest`, `purchases/service.test.ts`, `inventory/service.ts`, `purchases/service.ts`, `transfers/schemas.ts`, `compact-document-row.tsx`, `terms.ts`, `can`, `Button`, `processes.ts`, `inventory/repository.ts`, `next`, `Actor`, `react`, `atas.ts`, `Result`, `atas/service.ts`, `new-contract-form.tsx`, `suppliers/service.ts`, `runAction`, `SupabaseProcessRepository`, `audit/service.ts`, `Services`, `lucide-react`, `action-runner.ts`, `file-upload.tsx`, `order.ts`, `entry-sources.ts`, `identity/actions.ts`, `notifications/service.ts`, `meetings/service.ts`, `identity.ts`, `formalizations/actions.ts`, `time.ts`, `groq.ts`, `reunioes/page.tsx`, `readableCouncilIds`, `meeting-ai/route.ts`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `ok` be split into smaller, more focused modules?**
  _Cohesion score 0.08974358974358974 - nodes in this community are weakly interconnected._