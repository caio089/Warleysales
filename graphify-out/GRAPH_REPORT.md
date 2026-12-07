# Graph Report - Warleysales  (2026-12-07)

## Corpus Check
- 617 files · ~295,888 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 2, .css 2, .example 1)

## Summary
- 3773 nodes · 13103 edges · 167 communities (135 shown, 32 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 463 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `93433363`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- relatorios/page.tsx
- container.ts
- MaterialOrder
- detailed.ts
- service-support.ts
- vitest
- SupabaseContractRepository
- formalizations/service.test.ts
- stock.ts
- formatCurrency
- formalizations.ts
- identity.ts
- apply_all.sql
- notifications.ts
- Tarefas
- react
- .insert
- public.receive_purchase_request
- transfer.ts
- compact-document-row.tsx
- package.json
- solicitacoes/[id]/page.tsx
- container.ts
- orders/schemas.ts
- runAction
- unwrap
- plan-calendar.ts
- inventory.ts
- navigation.ts
- Input
- guard.ts
- react
- public.profiles
- fail
- pdf.ts
- public.correct_purchase_request
- atas/service.ts
- callback-app/app/page.tsx
- 20261102000006_fk_indexes.sql
- governance-tab.tsx
- dependencies
- react-dom
- MembershipRepository
- identity/service.ts
- public.record_meeting_evidence
- extract-request/route.ts
- meetings/service.ts
- dashboard/page.tsx
- apply_all.sql
- audit/service.ts
- check-supabase.mjs
- formalization.ts
- material-order-dialog.tsx
- simple-table.tsx
- email-delivery.ts
- request-template.ts
- log
- new-ata-form.tsx
- createSessionClient
- can
- analysis.ts
- components.json
- createMemoryRepositories
- Auditoria de desempenho do Warley
- RetentionRepository
- process-view.tsx
- entry-sources.ts
- compilerOptions
- toast-store.ts
- react-dom
- compilerOptions
- callback-server.mjs
- process-history.ts
- Design Spec: Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel"
- repositories.ts
- notifications/service.ts
- direct-upload.test.ts
- ActionForm
- formalizations/actions.ts
- import-pca-crcpi-2027.mjs
- public.schedule_calendar_follow_up
- buttonVariants
- PDFReport
- decimal.ts
- InventoryRepository
- scripts
- Especificação de Design: Vínculo Solicitação-Processo e Painel Rápido de Anexagem
- badge.tsx
- 2. Requisitos e Casos de Uso
- Arquitetura proposta
- Proposta de experiência simplificada
- public.receive_purchase_request_for_selected_contract
- time.ts
- feedback-states.tsx
- pg_temp.act_as
- homologateFormalizationAction
- @playwright/test
- cnpj.ts
- purchases/service.ts
- groq.ts
- concorrencia.sh
- bundle-migrations.sh script
- vercel.json
- Fase 1 — Descoberta e Arquitetura (fonte da verdade)
- Global Constraints
- notification-destination.ts
- orders/actions.ts
- Documento de Design Técnico: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria
- Documento de Design Técnico: Redesign Visual e Arquitetura em Abas da Página de Processos
- Global Constraints
- Plano de testes e validação UX
- contracts/actions.ts
- InMemoryNotificationRepository
- pdf/route.ts
- Execução local, deploy e backups
- meeting-ai/route.ts
- Global Constraints
- whatsapp.ts
- atas/pdf-extraction.ts
- Validação realmente executada
- process-attachment-sheet.tsx
- Global Constraints
- Checklist de execução
- Execução dos blocos 1 e 2
- levels.ts
- Pendências e limitações conhecidas
- purchases/service.test.ts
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
- InMemoryMembershipRepository
- home-overview.test.tsx
- receiveFormAction
- processes/service.ts
- next
- db.ts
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
- `Task 5: Trilha de Auditoria Multidimensional (Filtros Avançados no Serviço e Adapters)` --references--> `AuditFilter`  [INFERRED]
  docs/superpowers/plans/2026-11-10-onda2-pedidos-justificativas-auditoria.md → src/modules/audit/schemas.ts

## Import Cycles
- None detected.

## Communities (167 total, 32 thin omitted)

### Community 0 - "relatorios/page.tsx"
Cohesion: 0.14
Nodes (23): BigStat(), ChartCard(), HomeOverview(), HomeOverviewProps, PROCESS_BAR, PROCESS_LABEL, kinds, ReportCentral() (+15 more)

### Community 1 - "container.ts"
Cohesion: 0.14
Nodes (22): InMemoryAtaRepository, setup(), InMemoryAuditRepository, AuditService, InMemoryContractRepository, FailingRepository, input, setup() (+14 more)

### Community 2 - "MaterialOrder"
Cohesion: 0.13
Nodes (19): Task 1: Migração SQL e Modelo de Domínio de Pedidos de Materiais (`material_orders`), Task 2: Serviços de Domínio e Repositórios de Pedidos de Materiais, approveMaterialOrder(), approveOrder, cancelMaterialOrder(), cancelOrder, changeMaterialOrderStatus(), changeOrderStatus (+11 more)

### Community 3 - "detailed.ts"
Cohesion: 0.16
Nodes (21): pdf-lib, GET(), GET(), auditEvents(), buildDetailedReport(), date(), DetailedFilter, DetailedKind (+13 more)

### Community 4 - "service-support.ts"
Cohesion: 0.07
Nodes (26): Contratos de serviço, Task 3: Serviço de Formalização e Veredito de Warley (`FormalizationService`), Task 2: Geração Automática do Próximo Número de Processo (`nextSequence`), 3.2. Serviços e Ações, 3.3. Repositório e Camada de Domínio, GET(), AuditRecorder, FormalizationService (+18 more)

### Community 5 - "vitest"
Cohesion: 0.10
Nodes (33): vitest, loadLookupsMock, loadScreenMock, loadScreenMock, { loadScreenMock, loadLookupsMock }, activeAta(), manager(), { createUser } (+25 more)

### Community 6 - "SupabaseContractRepository"
Cohesion: 0.21
Nodes (4): SupabaseContractRepository, toPayload(), toPayload(), callRpc()

### Community 7 - "formalizations/service.test.ts"
Cohesion: 0.13
Nodes (7): InMemoryDocumentRepository, createProcessWithProgress(), Ctx, PDF, InMemoryProcessRepository, InMemoryPurchaseRequestRepository, MemoryTable

### Community 8 - "stock.ts"
Cohesion: 0.23
Nodes (20): none, applyMovement(), availableOf(), dispatchReservedStock(), INCREASING, MovementOutcome, physicalFromLedger(), provisionBlocked() (+12 more)

### Community 9 - "formatCurrency"
Cohesion: 0.20
Nodes (15): AtaBalancePanel(), buildAtaBalanceRows(), AtaPage(), Content(), metadata, CloseContractForm(), Content(), ContractPage() (+7 more)

### Community 10 - "formalizations.ts"
Cohesion: 0.15
Nodes (11): FormalizationCardProps, ContractingTabProps, FormalizationStatus, ProcessFormalization, FormalizationFilter, FormalizationRepository, InMemoryFormalizationRepository, FormalizationRow (+3 more)

### Community 11 - "identity.ts"
Cohesion: 0.24
Nodes (6): CouncilRepository, Council, CouncilRow, SupabaseCouncilRepository, toCouncil(), toRow()

### Community 12 - "apply_all.sql"
Cohesion: 0.04
Nodes (71): contract_ata_items_ata_item_id_idx, contract_ata_items_contract_id_idx, contract_ata_process_insert, contract_ata_process_update, contract_receipt_line_integrity, contract_receipt_lines_contract_idx, contracts_ata_id_idx, idx_ata_allocations_council_id (+63 more)

### Community 13 - "notifications.ts"
Cohesion: 0.19
Nodes (8): RepositoryAlertSource, AlertEntityType, AlertMilestone, AlertSource, NotificationRepository, AppNotification, ExpiringItem, NotificationRow

### Community 14 - "Tarefas"
Cohesion: 0.06
Nodes (33): Ordem e checkpoints, Regras, Roadmap de implementação, Tarefas, UX-01 — Verificar isolamento E2E existente, UX-02 — Tornar compra/recebimento íntegros, UX-03 — Verificar policy e guards por serviço, UX-04 — Corrigir ajuste e linhas de solicitação (+25 more)

### Community 15 - "react"
Cohesion: 0.08
Nodes (30): FixtureReady(), FixtureLayout(), @base-ui/react, react, FormalizationQueue(), FormalizationQueueProps, INSTRUMENT_LABELS, PendingFormalizationItem (+22 more)

### Community 16 - ".insert"
Cohesion: 0.10
Nodes (3): InMemoryMeetingRepository, InMemoryTransferRepository, setup()

### Community 17 - "public.receive_purchase_request"
Cohesion: 0.06
Nodes (34): public.append_commitment_event(), public.save_ata(), public.save_contract(), trg_ata_commitments_immutable, trg_ata_extensions_immutable, trg_contract_amendments_immutable, public.append_commitment_event(), trg_ata_commitments_no_truncate (+26 more)

### Community 18 - "transfer.ts"
Cohesion: 0.13
Nodes (16): changeTransferStatus(), HOLDS_RESERVATION, receiveEffect(), stockEffectFor(), TRANSFER_TRANSITIONS, TransferStatus, TransferStockEffect, TransferRepository (+8 more)

### Community 19 - "compact-document-row.tsx"
Cohesion: 0.11
Nodes (38): Task 2: Interface de Artefatos Adicionais no Drawer e na Página do Processo, Task 6: Painel Lateral (*Sheet*) de Anexagem Rápida em `/processos`, 4.3. Componente `ProcessAttachmentSheet` em `/processos`, ArchiveDocumentButton(), CompactDocumentFile, CompactDocumentRow(), handleDownload(), handleFileSelected() (+30 more)

### Community 20 - "package.json"
Cohesion: 0.12
Nodes (22): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.4.6, tailwindcss@^4, @tailwindcss/turbopack@^4, @types/node@^22.20.5, @types/react@^19 (+14 more)

### Community 21 - "solicitacoes/[id]/page.tsx"
Cohesion: 0.14
Nodes (13): Content(), metadata, RequestPage(), PROCESS_FLOW_STEPS, REQUEST_FLOW_STEPS, REQUEST_LIFECYCLE, REQUEST_RAIL_ALIAS, requestRailKey() (+5 more)

### Community 22 - "container.ts"
Cohesion: 0.06
Nodes (38): StockSectionProps, AtaExtension, ExtensionRequest, AtaView, original, addAmendment(), AmendmentInput, ContractAmendment (+30 more)

### Community 23 - "orders/schemas.ts"
Cohesion: 0.15
Nodes (15): MaterialOrderFilter, ApproveMaterialOrderInput, approveMaterialOrderSchema, CancelMaterialOrderInput, cancelMaterialOrderSchema, CreateMaterialOrderInput, createMaterialOrderItemSchema, createMaterialOrderSchema (+7 more)

### Community 24 - "runAction"
Cohesion: 0.09
Nodes (38): ataStepFormAction(), createAtaFormAction(), linkAtaProcessFormAction(), optionalId(), processReturnPath(), readProcessItems(), setAllocationsFormAction(), toNumber() (+30 more)

### Community 25 - "unwrap"
Cohesion: 0.07
Nodes (13): SupabaseMembershipRepository, SupabaseNotificationRepository, toNotification(), SupabaseMaterialOrderRepository, snapshotToJson(), toProcess(), toProcessChanges(), SupabaseRetentionRepository (+5 more)

### Community 26 - "plan-calendar.ts"
Cohesion: 0.06
Nodes (49): MonthDialog(), MonthDialogProps, citedInstruments(), expiryFromText(), guardNatureza(), identifyPlanDate(), joinedNotes(), MONTH_NAME (+41 more)

### Community 27 - "inventory.ts"
Cohesion: 0.18
Nodes (16): MovementType, keyOf(), StockKey, StockMutation, StockRow, StockState, createMaterialSchema, MovementRecord (+8 more)

### Community 28 - "navigation.ts"
Cohesion: 0.18
Nodes (17): AccessContext, ALL_ROLES, filterNavigation(), NAV_GROUPS, NAV_ITEMS, NavGroup, NavItem, STAFF_ROLES (+9 more)

### Community 29 - "Input"
Cohesion: 0.09
Nodes (27): MembershipForms(), Option, ProvisionCouncilForm(), buildInitialDrafts(), PriceResearchForm(), PriceResearchSummary(), CorrectionForm(), Item (+19 more)

### Community 30 - "guard.ts"
Cohesion: 0.22
Nodes (6): 6. Estratégia de Testes, authorize(), PermissionAction, admin, Role, roleMatrix

### Community 31 - "react"
Cohesion: 0.07
Nodes (97): lucide-react, AuditPage(), AuditPageProps, Content(), metadata, one(), AdministrationPage(), Content() (+89 more)

### Community 32 - "public.profiles"
Cohesion: 0.12
Nodes (32): public.administrative_processes, public.ata_allocations, public.ata_commitments, public.ata_extensions, public.ata_items, public.attachments, public.contract_amendments, public.contracts (+24 more)

### Community 33 - "fail"
Cohesion: 0.10
Nodes (11): Material, InventoryService, MeetingService, parseProcessNumber(), isUniqueViolation(), guard(), Actor, fail() (+3 more)

### Community 34 - "pdf.ts"
Cohesion: 0.16
Nodes (23): ACTION_LABELS, auditDetails(), auditReportPdf(), ChartColor, ChartDatum, COLORS, createBase(), dateTime() (+15 more)

### Community 35 - "public.correct_purchase_request"
Cohesion: 0.11
Nodes (16): trg_audit_logs_immutable, idx_administrative_processes_created_by, idx_audit_logs_actor_id, public.correct_purchase_request(), public.set_document_exception(), public.set_process_estimated_value(), public.set_process_validity_start_date(), public.set_process_contracting_mode() (+8 more)

### Community 36 - "atas/service.ts"
Cohesion: 0.10
Nodes (24): AtaBalance, CommitmentEventType, CommitRequest, computeAtaBalance(), CouncilAllocation, validateAllocations(), validateCommitment(), ATA_INITIAL_YEARS (+16 more)

### Community 37 - "callback-app/app/page.tsx"
Cohesion: 0.08
Nodes (39): ComponentShowcase(), fixtureOrder, props, rows, NavigationFixture(), MeetingDialog(), MeetingDialogProps, openProcessAttachment() (+31 more)

### Community 38 - "20261102000006_fk_indexes.sql"
Cohesion: 0.04
Nodes (46): public.apply_stock_mutation(), public.save_purchase_request(), public.save_transfer(), trg_stock_movements_immutable, idx_attachments_council_id, idx_attachments_type_code, idx_attachments_uploaded_by, idx_councils_responsible_user_id (+38 more)

### Community 39 - "governance-tab.tsx"
Cohesion: 0.36
Nodes (6): ProcessActionsProps, GovernanceTab(), GovernanceTabProps, BASE_PROPS, ProcessStatus, ProcessRow

### Community 40 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, ai@^7.0.159, @ai-sdk/groq@^4.0.74, @base-ui/react@^1.9.0, gsap@^3.15.0, @gsap/react@^2.1.2, lucide-react@^1.66.0, next@16.4.6 (+15 more)

### Community 41 - "react-dom"
Cohesion: 0.10
Nodes (26): react-dom, AtaValidityField(), applyStart(), onBrChange(), firstDayOfMonth(), QuickDateButton(), validStartDateFromInput(), matchPdfItems() (+18 more)

### Community 42 - "MembershipRepository"
Cohesion: 0.28
Nodes (4): MembershipRepository, MembershipRecord, ProfileSummary, MembershipService

### Community 43 - "identity/service.ts"
Cohesion: 0.18
Nodes (13): STAFF_CATEGORIES, STAFF_CATEGORY_LABELS, assignMembershipSchema, councilFields, createCouncilSchema, MembershipDirectory, removeMembershipSchema, updateCouncilSchema (+5 more)

### Community 44 - "public.record_meeting_evidence"
Cohesion: 0.14
Nodes (16): public.save_meeting(), idx_meeting_action_items_meeting_id, idx_meeting_action_items_responsible_id, idx_meetings_created_by, idx_meetings_minutes_registered_by, keep_meeting_task_completion, private.keep_meeting_task_completion(), public.meeting_attendance (+8 more)

### Community 45 - "extract-request/route.ts"
Cohesion: 0.15
Nodes (16): mammoth@^1.13.0, mammoth, xlsx, POST(), detectRequestDocument(), extractRequestDocumentText(), extractSpreadsheetText(), extractWordText() (+8 more)

### Community 46 - "meetings/service.ts"
Cohesion: 0.12
Nodes (18): changeMeetingStatus(), MEETING_TRANSITIONS, MeetingStatus, MeetingRepository, ActionItem, actionItemSchema, changeMeetingStatusSchema, Meeting (+10 more)

### Community 47 - "dashboard/page.tsx"
Cohesion: 0.14
Nodes (21): Task 3: Reestruturação da Visão Geral em 4 KPIs Mestres e Grid 2 Colunas Balanceadas, ApprovalQueue(), PendingApprovalItem, DashboardFilters(), DashboardFiltersProps, FOCUS_OPTIONS, hrefFor(), DashboardContent() (+13 more)

### Community 48 - "apply_all.sql"
Cohesion: 0.06
Nodes (87): administrative_processes_responsible_id_idx, administrative_processes_responsible_membership, calendar_appointments_scope_date_idx, check_staff_membership, council_memberships_one_director, idx_administrative_processes_created_by, idx_attachments_council_id, idx_attachments_type_code (+79 more)

### Community 49 - "audit/service.ts"
Cohesion: 0.18
Nodes (10): AuditRepository, parseDateRange(), AuditEntry, AuditFilter, AuditResult, NewAuditEntry, AuditRow, parseDateRange() (+2 more)

### Community 50 - "check-supabase.mjs"
Cohesion: 0.22
Nodes (7): admin, anon, bucket, env, opts, results, TABLES

### Community 51 - "formalization.ts"
Cohesion: 0.14
Nodes (14): BASE_FORMALIZATION, MOCK_SUPPLIERS, contractedItemSchema, formalizationStatuses, formalizationStatusSchema, HomologateFormalizationInput, homologateFormalizationSchema, InstrumentType (+6 more)

### Community 52 - "material-order-dialog.tsx"
Cohesion: 0.17
Nodes (16): 5. Componentes existentes a reutilizar e mudanças propostas, 6. Valores, estados e mensagens: salvaguardas, Reutilização em painéis por perfil, CouncilWorkspace(), CouncilWorkspaceProps, ActionHub(), ActionItem, buildCouncilActions() (+8 more)

### Community 53 - "simple-table.tsx"
Cohesion: 0.04
Nodes (94): columns, Kind, kinds, processRows, RouteFixture(), rows, titles, weekdays (+86 more)

### Community 54 - "email-delivery.ts"
Cohesion: 0.19
Nodes (6): digestMessage(), dispatchNotificationEmails(), EmailDispatchSummary, EmailMessage, EmailSender, groupByRecipient()

### Community 55 - "request-template.ts"
Cohesion: 0.16
Nodes (19): GET(), buildRequestExcelTemplate(), buildRequestWordTemplate(), escapeXml(), htmlTablesToMatrices(), ITEM_ALIASES, matchAlias(), normalizeHeader() (+11 more)

### Community 56 - "log"
Cohesion: 0.11
Nodes (17): GET, GET, GET, provisionCouncilAccess(), schema, isCronAuthorized(), createCronHandler(), CronHandlerOptions (+9 more)

### Community 57 - "new-ata-form.tsx"
Cohesion: 0.26
Nodes (11): CurrencyFixture(), AtaMaterialLine, AtaMaterialsValues(), buildDrafts(), parseMoney(), formatCurrencyDraft(), normalizeCurrencyDecimal(), updateCurrencyDraft() (+3 more)

### Community 58 - "createSessionClient"
Cohesion: 0.08
Nodes (23): Arquitetura (estado atual da implementação), Banco: privilégios e schema `private`, Concorrência e atomicidade, Jobs (Vercel Cron), Sessão e autenticação, Visão geral, Conclusões classificadas e prioridade revisada, Diagnóstico validado de UX (+15 more)

### Community 59 - "can"
Cohesion: 0.14
Nodes (25): zod, followUpInput, input, submit(), meetingReviewAction(), markNotificationReadFormAction(), saveProcessContractingMode(), saveProcessEstimatedValue() (+17 more)

### Community 60 - "analysis.ts"
Cohesion: 0.32
Nodes (9): generateReportAnalysis(), analysisSchema, auditSources(), fallbackReportAnalysis(), operationalSources(), parseReportAnalysis(), ReportAnalysis, ReportSource (+1 more)

### Community 61 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 62 - "createMemoryRepositories"
Cohesion: 0.18
Nodes (3): InMemoryCouncilRepository, InMemoryMaterialOrderRepository, createMemoryRepositories()

### Community 63 - "Auditoria de desempenho do Warley"
Cohesion: 0.20
Nodes (9): Arquitetura e caminho dos dados, Auditoria de desempenho do Warley, Diagnóstico executivo, Gargalos priorizados, IA, Implementação posterior à auditoria, Matriz de regressão, Medições e limites (+1 more)

### Community 64 - "RetentionRepository"
Cohesion: 0.18
Nodes (6): InMemoryRetentionRepository, RetentionRepository, CleanupRun, RetentionAuthorization, RetentionHold, HoldRow

### Community 65 - "process-view.tsx"
Cohesion: 0.08
Nodes (38): AtaBalanceRow, auctionLabel(), FormalizationCard(), FormalizationSupplier, formatAuctionDate(), INSTRUMENT_LABELS, PROCESS_TAB_IDS, processTabFromSearch() (+30 more)

### Community 66 - "entry-sources.ts"
Cohesion: 0.35
Nodes (11): buildStockEntrySources(), RECEIVABLE, StockEntryItem, assertContractAllowsReceive(), assertReceiveLinesWithinContract(), contractedQuantityByAtaItem(), ContractForReceiveGate, maxReceivableAgainstContract() (+3 more)

### Community 67 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 68 - "toast-store.ts"
Cohesion: 0.16
Nodes (15): geistMono, jakarta, metadata, RootLayout(), dismissToast(), emit(), EMPTY, listeners (+7 more)

### Community 69 - "react-dom"
Cohesion: 0.15
Nodes (18): StockEntrySource, EntryFromProcessForm(), isLedgerType(), LedgerType, Line, MovementForm(), MovementFormProps, newLine() (+10 more)

### Community 70 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 71 - "callback-server.mjs"
Cohesion: 0.12
Nodes (10): nextConfig, repoRoot, app, auth, authState, build, handle, require (+2 more)

### Community 72 - "process-history.ts"
Cohesion: 0.15
Nodes (15): buildProcessHistory(), DOCUMENT_LABEL, documentPlacementDates(), documentTypeLabel(), ProcessHistoryInput, REQUEST_EVENT_TITLE, toIso(), ADDITIONAL_DOCUMENT_TYPE_CODES (+7 more)

### Community 73 - "Design Spec: Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel""
Cohesion: 0.11
Nodes (17): 1. Contexto e Problema, 2. Objetivos e Não-Objetivos, 3.1. Topo & Briefing Executivo de IA, 3.2. Régua de Métricas Estratégicas (4 KPIs Mestres), 3.3. Grid Balanceado em 2 Colunas (50 / 50), 3.4. Rodapé Limpo, 3. Especificação Detalhada da Página "Visão Geral" (`/dashboard`), 4.1. Topo & Barra de Atalhos Rápidos (+9 more)

### Community 74 - "repositories.ts"
Cohesion: 0.12
Nodes (6): SupabaseDocumentRepository, SupabaseProcessRepository, SupabaseStorage, toAttachment(), SupabaseSupplierRepository, createSupabaseRepositories()

### Community 75 - "notifications/service.ts"
Cohesion: 0.30
Nodes (8): ALERT_MILESTONES, AlertCandidate, dedupKey(), DueAlert, reachedMilestone(), selectDueAlerts(), AlertRunSummary, markReadSchema

### Community 76 - "direct-upload.test.ts"
Cohesion: 0.20
Nodes (5): declared(), newProcess(), PDF, sha(), InMemoryStorage

### Community 77 - "ActionForm"
Cohesion: 0.08
Nodes (55): Option, RetentionForms(), StaffCategoryForm(), NewAtaForm(), EditCouncilForm(), NewCouncilForm(), AmendmentForm(), NewMaterialForm() (+47 more)

### Community 78 - "formalizations/actions.ts"
Cohesion: 0.22
Nodes (15): on_auth_user_created, private.has_council_access(), private.has_council_role(), private.is_central_admin(), public.audit_logs, public.council_memberships, public.councils, public.handle_new_user() (+7 more)

### Community 79 - "import-pca-crcpi-2027.mjs"
Cohesion: 0.08
Nodes (40): assertOk(), buildNote(), cleanText(), contractingForm(), groupLabel(), loadEnv(), main(), moneyBr() (+32 more)

### Community 80 - "public.schedule_calendar_follow_up"
Cohesion: 0.31
Nodes (4): calendar_appointments_root_idx, calendar_appointments_source_idx, calendar_appointments_source_root_unique, public.schedule_calendar_follow_up()

### Community 81 - "buttonVariants"
Cohesion: 0.23
Nodes (11): CalendarOrgFilter(), CalendarOrgFilterProps, hrefFor(), CalendarReportPanel(), CalendarReportPanelProps, CalendarioPage(), Content(), metadata (+3 more)

### Community 83 - "decimal.ts"
Cohesion: 0.31
Nodes (7): calculateContractAtaValue(), calculateStockSummary(), PERCENT_SCALE, percentage(), QUANTITY_SCALE, roundPercent(), roundTo()

### Community 85 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, db:bundle, db:check, db:seed-demo, dev, e2e, lint (+3 more)

### Community 86 - "Especificação de Design: Vínculo Solicitação-Processo e Painel Rápido de Anexagem"
Cohesion: 0.12
Nodes (15): 1. Visão Geral e Contexto, 2. Requisitos e Casos de Uso, 3.1. Banco de Dados (PostgreSQL / Supabase), 3.2. Sequenciamento de Processos (`nextProcessNumber`), 3. Arquitetura e Modelo de Dados, 4.1. Formulário em `/solicitacoes/nova`, 4.2. Card em `/solicitacoes/[id]`, 4. Design de Interface (UI/UX) (+7 more)

### Community 87 - "badge.tsx"
Cohesion: 0.25
Nodes (6): class-variance-authority@^0.7.1, cn@^0.5.2, class-variance-authority, cn, Badge(), badgeVariants

### Community 88 - "2. Requisitos e Casos de Uso"
Cohesion: 0.14
Nodes (13): 1. Visão Geral e Objetivos, 2. Requisitos e Casos de Uso, 3.1. Migração PostgreSQL / Supabase, 3. Modelo de Dados e Arquitetura, 4. Segurança, Permissões e Auditoria, 5. Estratégia de Testes, Especificação de Design: Onda 1 — Estoque Bloqueado, Formalização, Economia e Usabilidade, UC-01: Registro do Valor Estimado e Bloqueio de Estoque (+5 more)

### Community 89 - "Arquitetura proposta"
Cohesion: 0.13
Nodes (14): Arquitetura proposta, Ações e integridade, Consultas, atualização e performance, Estados explícitos, Estrutura lógica existente a preservar, Formulários e acessibilidade, Indicadores e domínios, Integrações e segurança operacional (+6 more)

### Community 90 - "Proposta de experiência simplificada"
Cohesion: 0.14
Nodes (13): Decisões pendentes e salvaguardas, Diagnóstico, Exemplos de tela, Fluxos atuais versus proposta, Início proposto, Menu proposto, Nomes recomendados, Objetivo e limites (+5 more)

### Community 92 - "time.ts"
Cohesion: 0.12
Nodes (32): AgendaBoard(), dateLabel(), FormState, hours, monthLabel(), MonthPlan, Option, Person (+24 more)

### Community 93 - "feedback-states.tsx"
Cohesion: 0.19
Nodes (11): Loading(), GlobalError(), ScreenResult, DataSourceUnavailableState(), ErrorState(), ForbiddenState(), StateShell(), StateShellProps (+3 more)

### Community 94 - "pg_temp.act_as"
Cohesion: 0.12
Nodes (15): idx_material_order_items_material, idx_material_order_items_order, idx_material_orders_council, idx_material_orders_created_at, idx_material_orders_requested_by, idx_material_orders_status, public.material_order_items, public.material_orders (+7 more)

### Community 95 - "homologateFormalizationAction"
Cohesion: 0.27
Nodes (9): Task 4: Card de Formalização no Processo e Cálculo de Economia em Tempo Real, Escopo e confiança, handleQuickHomologate(), assertInstrumentsLinked(), homologateFormalizationAction(), parseMoney(), rejectFormalizationAction(), submitFormalizationFormAction() (+1 more)

### Community 96 - "@playwright/test"
Cohesion: 0.09
Nodes (14): evidence, routes, sanitizeText(), sanitizeUrl(), destinations, @playwright/test@^1.65.1, envFiles, envNames (+6 more)

### Community 97 - "cnpj.ts"
Cohesion: 0.73
Nodes (4): checkDigit(), formatCnpj(), isValidCnpj(), onlyDigits()

### Community 98 - "purchases/service.ts"
Cohesion: 0.06
Nodes (36): Task 4: Justificativa Obrigatória para Encerramento Incompleto (< 100%), PurchaseRequest, PurchaseRequestEvent, RequestStatus, applyReceipt(), ReceiptItemResult, ReceiptItemState, ReceiptLine (+28 more)

### Community 99 - "groq.ts"
Cohesion: 0.05
Nodes (49): 1. Diagnóstico da página atual, 2. Hierarquia proposta, 3. Wireframe detalhado, 4. Fluxos de acesso rápido, 7. Plano incremental, 8. Critérios de validação, Decisões para aprovação, Estoque e materiais (+41 more)

### Community 100 - "concorrencia.sh"
Cohesion: 0.60
Nodes (4): PATH, reserve_client(), send_entry(), concorrencia.sh script

### Community 110 - "Fase 1 — Descoberta e Arquitetura (fonte da verdade)"
Cohesion: 0.17
Nodes (11): 10. Riscos, 1. Regras confirmadas (imutáveis sem decisão do usuário), 2. Decisões pendentes (bloqueios reais), 3. Hipóteses técnicas (documentadas), 4. Mapa de arquitetura, 5. Modelo relacional (núcleo, refinado), 6. Matriz de permissões (resumo), 7. Máquinas de estado (+3 more)

### Community 111 - "Global Constraints"
Cohesion: 0.18
Nodes (10): Global Constraints, Plano de Implementação: Onda 1 — Estoque Bloqueado, Formalização, Economia e Usabilidade, Task 1: Migração SQL e Entidades de Domínio (Formalizações e Estoque Bloqueado), Task 2: Provisionamento Automático de Estoque Bloqueado pela Solicitação, Task 5: Fila de Veredito de Warley no Dashboard e Destaque de Economia no Portal do Gestor, Task 6: Segmentação de Estoque (Bloqueado, Pronto para Uso, Utilizado, % Liberado), Task 7: Ajustes Imediatos de Usabilidade (Botão Voltar, Visibilidade de Nova Solicitação e Termo Órgão), Task 8: Consolidação, Validação Geral e Empacotamento de Migrações (+2 more)

### Community 112 - "notification-destination.ts"
Cohesion: 0.36
Nodes (7): Lookup, notificationDestination(), NotificationReference, notificationResourceKey(), resolveNotificationDestinations(), ata, contract

### Community 113 - "orders/actions.ts"
Cohesion: 0.16
Nodes (16): OrderQueue(), handleApprove(), handleConfirmReject(), MaterialOrderForm(), handleSubmit(), resetForm(), approveMaterialOrderAction(), cancelMaterialOrderAction() (+8 more)

### Community 114 - "Documento de Design Técnico: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria"
Cohesion: 0.18
Nodes (10): 1. Contexto e Objetivos, 2.1 Modelo de Dados (Supabase Migration), 2.2 Regras de Negócio e Domínio de Estoque, 2.3 Interfaces de Usuário para Pedidos, 2. Subsistema 1: Pedidos de Materiais (`material_orders`), 4.1 Expansão dos Filtros de Auditoria (`AuditService.list`), 4.2 Reformulação da Página de Relatórios (`/relatorios`), 4. Subsistema 3: Trilha de Auditoria Multidimensional & Relatórios Consolidados (+2 more)

### Community 115 - "Documento de Design Técnico: Redesign Visual e Arquitetura em Abas da Página de Processos"
Cohesion: 0.18
Nodes (10): 1. Contexto e Diagnóstico dos Problemas Atuais, 2. Objetivos do Redesign, 3.1 Cabeçalho & Régua de 4 Métricas (`ProcessHeader`), 3.2 Aba 1: `📁 Documentação (7+N)` (`ProcessDocumentationTab`), 3.3 Aba 2: `🤝 Contratação, Atas & Economia` (`ProcessContractingTab`), 3.4 Aba 3: `⚙️ Governança & Histórico` (`ProcessGovernanceTab`), 3. Arquitetura da Solução e Componentes, 4. Garantia de Compatibilidade e Invariantes (+2 more)

### Community 116 - "Global Constraints"
Cohesion: 0.20
Nodes (9): Global Constraints, Redesign Visual da Página de Processos — Plano de Implementação, Task 1: Componente de Topo Executivo e Régua de Métricas (`ProcessHeader`), Task 2: Linha Compacta de Documento (`CompactDocumentRow`), Task 3: Aba 1 — Pasta Documental (`DocumentationTab`), Task 4: Ajustar Alinhamento do Formulário em `FormalizationCard` e Criar Aba 2 (`ContractingTab`), Task 5: Aba 3 — Governança e Histórico (`GovernanceTab`), Task 6: Orquestração da Página Principal com Tabs (`/processos/[id]/page.tsx`) (+1 more)

### Community 117 - "Plano de testes e validação UX"
Cohesion: 0.20
Nodes (9): Camadas e evidência, E2E e navegação, Estado da execução, Estados e segurança, Gate de baseline técnica, Integridade backend prioritária, Matriz navegador e acessibilidade, Plano de testes e validação UX (+1 more)

### Community 118 - "contracts/actions.ts"
Cohesion: 0.42
Nodes (7): addAmendmentFormAction(), closeContractFormAction(), createContractFormAction(), linkContractProcessFormAction(), optionalNumber(), optionalText(), processReturnPath()

### Community 120 - "pdf/route.ts"
Cohesion: 0.47
Nodes (7): branding(), download(), GET(), calculateSavings(), demoCouncilIds(), hasOperationalData(), savingsForExport()

### Community 121 - "Execução local, deploy e backups"
Cohesion: 0.25
Nodes (7): Aplicar o banco (migrations 0001–0007 + seed + bucket), Backups, Deploy (Vercel + Supabase), Execução local, deploy e backups, Local sem Docker (validação do SQL), Primeiro acesso (cadastro somente por convite, P7), Projeto Supabase e variáveis (estado real)

### Community 122 - "meeting-ai/route.ts"
Cohesion: 0.14
Nodes (18): draftSchema, GET(), maxDuration, getUrl(), AUDIO_TYPES, MeetingMediaPanel(), openSavedAudio(), saveAudio() (+10 more)

### Community 123 - "Global Constraints"
Cohesion: 0.29
Nodes (6): Global Constraints, Plano de Implementação: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria, Task 3: Server Actions e Interfaces de Pedidos no Portal do Órgão e Fila de Warley, Task 5: Trilha de Auditoria Multidimensional (Filtros Avançados no Serviço e Adapters), Task 6: Reformulação da Página de Relatórios e Tela de Auditoria com Abas e Filtros, Task 7: Consolidação Geral, `db:bundle`, `db:check`, Testes 100% e Build

### Community 124 - "whatsapp.ts"
Cohesion: 0.53
Nodes (4): formatWhatsapp(), onlyDigits(), parseWhatsapp(), WhatsappParse

### Community 125 - "atas/pdf-extraction.ts"
Cohesion: 0.29
Nodes (5): ExtractedAta, ExtractedAtaItem, extractedItemSchema, extractedSchema, valid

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

### Community 131 - "levels.ts"
Cohesion: 0.33
Nodes (5): classifyStockLevel(), CRITICAL_RATIO, reconciliationDifference(), StockLevel, stockLevelLabel

### Community 133 - "Pendências e limitações conhecidas"
Cohesion: 0.33
Nodes (5): Decisões do usuário ainda abertas, Limitações de projeto, O que depende do usuário, Pendências e limitações conhecidas, Validação (ver `07-validacao-executada.md`)

### Community 134 - "purchases/service.test.ts"
Cohesion: 0.53
Nodes (5): approver(), ataItem(), manager(), stockOf(), submitted()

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

### Community 151 - "home-overview.test.tsx"
Cohesion: 0.40
Nodes (4): baseAtas, baseContracts, baseDeliveries, baseStock

### Community 152 - "receiveFormAction"
Cohesion: 0.50
Nodes (4): 3.1 Encerramento de Processo com Documentação Parcial, 3.2 Recebimento de Materiais com Saldo Pendente, 3. Subsistema 2: Justificativas para Conclusão Incompleta (< 100%), receiveFormAction()

### Community 153 - "processes/service.ts"
Cohesion: 0.05
Nodes (68): Task 1: Migração SQL e Modelo de Domínio para Artefatos Adicionais (`OUTRO`), LinkedProcessCardProps, sanitizeFileName(), SIGNATURES, startsWith(), pdf, ValidatedFile, validateUpload() (+60 more)

### Community 157 - "next"
Cohesion: 0.07
Nodes (21): nextConfig, next, unpdf, POST(), POST(), AuthenticatedShell(), metadata, NewCouncilPage() (+13 more)

### Community 161 - "db.ts"
Cohesion: 0.09
Nodes (23): Frontend, API e banco, CommitmentEvent, AtaStatus, AtaRow, CommitmentRow, SupabaseAtaRepository, toAta(), toCommitment() (+15 more)

### Community 181 - "loadProcessDocumentsAction"
Cohesion: 0.33
Nodes (5): Global Constraints, Plano de Implementação: Onda 3 — Documentos Adicionais nos Processos, Centralização da Navegação e UI de Reuniões, Task 3: Centralização do Módulo Acompanhamento na Navegação Lateral, Task 4: Modernização de UI/UX do Módulo de Reuniões, Task 5: Consolidação Geral, `db:bundle`, `db:check`, Testes 100% e Build

### Community 197 - "identity/actions.ts"
Cohesion: 0.10
Nodes (21): @supabase/ssr@^0.12.7, @supabase/ssr, @supabase/supabase-js, credentialsSchema, emailSchema, homeForCurrentUser(), newPasswordSchema, requestPasswordRecoveryAction() (+13 more)

## Knowledge Gaps
- **1 isolated node(s):** `PATH`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1013 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **32 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ok()` connect `fail` to `relatorios/page.tsx`, `MaterialOrder`, `detailed.ts`, `service-support.ts`, `vitest`, `formalizations/service.test.ts`, `stock.ts`, `formatCurrency`, `identity.ts`, `transfer.ts`, `compact-document-row.tsx`, `solicitacoes/[id]/page.tsx`, `container.ts`, `processes/service.ts`, `inventory.ts`, `next`, `guard.ts`, `react`, `db.ts`, `atas/service.ts`, `callback-app/app/page.tsx`, `MembershipRepository`, `identity/service.ts`, `meetings/service.ts`, `dashboard/page.tsx`, `audit/service.ts`, `simple-table.tsx`, `log`, `createSessionClient`, `can`, `entry-sources.ts`, `identity/actions.ts`, `repositories.ts`, `notifications/service.ts`, `ActionForm`, `buttonVariants`, `homologateFormalizationAction`, `purchases/service.ts`, `groq.ts`, `meeting-ai/route.ts`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **What connects `PATH` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `relatorios/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13793103448275862 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `relatorios/page.tsx`, `container.ts`, `MaterialOrder`, `detailed.ts`, `purchases/service.test.ts`, `formalizations/service.test.ts`, `stock.ts`, `formatCurrency`, `react`, `transfer.ts`, `compact-document-row.tsx`, `package.json`, `container.ts`, `home-overview.test.tsx`, `processes/service.ts`, `plan-calendar.ts`, `navigation.ts`, `Input`, `guard.ts`, `react`, `fail`, `pdf.ts`, `atas/service.ts`, `callback-app/app/page.tsx`, `governance-tab.tsx`, `react-dom`, `extract-request/route.ts`, `dashboard/page.tsx`, `formalization.ts`, `material-order-dialog.tsx`, `simple-table.tsx`, `email-delivery.ts`, `request-template.ts`, `log`, `new-ata-form.tsx`, `createSessionClient`, `analysis.ts`, `process-view.tsx`, `entry-sources.ts`, `react-dom`, `callback-server.mjs`, `process-history.ts`, `notifications/service.ts`, `direct-upload.test.ts`, `import-pca-crcpi-2027.mjs`, `decimal.ts`, `time.ts`, `feedback-states.tsx`, `homologateFormalizationAction`, `cnpj.ts`, `purchases/service.ts`, `groq.ts`, `notification-destination.ts`, `orders/actions.ts`, `pdf/route.ts`, `meeting-ai/route.ts`, `whatsapp.ts`, `atas/pdf-extraction.ts`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `container.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `fail()` connect `fail` to `relatorios/page.tsx`, `MaterialOrder`, `detailed.ts`, `service-support.ts`, `vitest`, `formalizations/service.test.ts`, `stock.ts`, `identity.ts`, `transfer.ts`, `compact-document-row.tsx`, `container.ts`, `runAction`, `processes/service.ts`, `inventory.ts`, `next`, `guard.ts`, `react`, `db.ts`, `atas/service.ts`, `callback-app/app/page.tsx`, `MembershipRepository`, `identity/service.ts`, `meetings/service.ts`, `audit/service.ts`, `log`, `createSessionClient`, `can`, `entry-sources.ts`, `identity/actions.ts`, `repositories.ts`, `notifications/service.ts`, `ActionForm`, `buttonVariants`, `homologateFormalizationAction`, `purchases/service.ts`, `groq.ts`, `meeting-ai/route.ts`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `MaterialOrder` be split into smaller, more focused modules?**
  _Cohesion score 0.13445378151260504 - nodes in this community are weakly interconnected._