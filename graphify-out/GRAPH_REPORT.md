# Graph Report - Warleysales  (2026-12-07)

## Corpus Check
- 622 files · ~298,412 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 2, .css 2, .example 1)

## Summary
- 3798 nodes · 13176 edges · 173 communities (140 shown, 33 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 463 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bb411273`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- relatorios/page.tsx
- container.ts
- MaterialOrder
- detailed.ts
- processes.ts
- vitest
- Contract
- purchases/service.test.ts
- inventory/service.ts
- pdf.ts
- formalization.ts
- identity.ts
- public.forbid_mutation
- notifications.ts
- Tarefas
- callback-app/app/layout.tsx
- purchases/service.ts
- public.receive_purchase_request
- service-support.ts
- compact-document-row.tsx
- package.json
- simple-table.tsx
- validity.ts
- lucide-react
- getSession
- unwrap
- plan-calendar.ts
- auth-stage.tsx
- navigation.ts
- Input
- solicitacoes/[id]/page.tsx
- react
- public.profiles
- fail
- toFortalezaDate
- public.correct_purchase_request
- atas/service.ts
- callback-app/app/page.tsx
- 20261102000006_fk_indexes.sql
- process-view.tsx
- dependencies
- new-contract-form.tsx
- suppliers/service.ts
- link-process-form.tsx
- public.record_meeting_evidence
- extract-request/route.ts
- SupabaseProcessRepository
- contracting-mode.ts
- apply_all.sql
- audit/service.ts
- check-supabase.mjs
- authenticated-shell.tsx
- lucide-react
- data-table-logic.ts
- email-delivery.ts
- request-template.ts
- log
- .insert
- TransferRepository
- runAction
- identity/repository.memory.ts
- components.json
- file-upload.tsx
- Auditoria de desempenho do Warley
- RetentionRepository
- formatCurrency
- Global Constraints
- compilerOptions
- toast-store.ts
- orders.ts
- compilerOptions
- callback-server.mjs
- process-history.ts
- Design Spec: Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel"
- db.ts
- notifications/service.ts
- processes/service.ts
- ActionForm
- formalizations/actions.ts
- import-pca-crcpi-2027.mjs
- public.schedule_calendar_follow_up
- app-shell.tsx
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
- SupabasePurchaseRequestRepository
- pg_temp.act_as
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
- orders/actions.ts
- Documento de Design Técnico: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria
- Documento de Design Técnico: Redesign Visual e Arquitetura em Abas da Página de Processos
- Global Constraints
- Plano de testes e validação UX
- ok
- analysis.ts
- SupabaseContractRepository
- Execução local, deploy e backups
- media-actions.ts
- Global Constraints
- identity/service.ts
- atas/extract-pdf/route.ts
- Validação realmente executada
- process-attachment-sheet.tsx
- Global Constraints
- Checklist de execução
- Execução dos blocos 1 e 2
- InMemoryNotificationRepository
- Pendências e limitações conhecidas
- retention/service.ts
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
- pdf/route.ts
- SupabaseDocumentRepository
- movement-form.tsx
- public.receive_purchase_request_for_selected_contract
- SupabaseFormalizationRepository
- ai-consent.test.ts
- next
- bundle-migrations.mjs
- module-insight.ts
- atas.ts
- Roadmap de implementação
- FailingRepository
- progress.ts
- identity/actions.ts

## God Nodes (most connected - your core abstractions)
1. `ok()` - 302 edges
2. `fail()` - 233 edges
3. `Result` - 207 edges
4. `Actor` - 135 edges
5. `next` - 121 edges
6. `vitest` - 117 edges
7. `react` - 98 edges
8. `runAction()` - 87 edges
9. `can()` - 83 edges
10. `unwrap()` - 80 edges

## Surprising Connections (you probably didn't know these)
- `Task 3: Orquestração na Criação de Solicitação (`createProcess`)` --references--> `ProcessService`  [INFERRED]
  docs/superpowers/plans/2026-11-10-solicitacao-processo-anexagem.md → src/modules/processes/service.ts
- `Task 2: Provisionamento Automático de Estoque Bloqueado pela Solicitação` --references--> `InventoryService`  [INFERRED]
  docs/superpowers/plans/2026-11-10-onda1-estoque-formalizacao-economia.md → src/modules/inventory/service.ts
- `Task 6: Segmentação de Estoque (Bloqueado, Pronto para Uso, Utilizado, % Liberado)` --references--> `InventoryService`  [INFERRED]
  docs/superpowers/plans/2026-11-10-onda1-estoque-formalizacao-economia.md → src/modules/inventory/service.ts
- `Task 2: Redesign Executivo do Briefing de IA (`BriefingCard`)` --references--> `BriefingFacts`  [INFERRED]
  docs/superpowers/plans/2026-11-11-redesign-visao-geral-e-meu-painel.md → src/modules/insights/briefing.ts
- `Task 5: Trilha de Auditoria Multidimensional (Filtros Avançados no Serviço e Adapters)` --references--> `AuditFilter`  [INFERRED]
  docs/superpowers/plans/2026-11-10-onda2-pedidos-justificativas-auditoria.md → src/modules/audit/schemas.ts

## Import Cycles
- None detected.

## Communities (173 total, 33 thin omitted)

### Community 0 - "relatorios/page.tsx"
Cohesion: 0.08
Nodes (34): BigStat(), ChartCard(), HomeOverview(), HomeOverviewProps, PROCESS_BAR, PROCESS_LABEL, baseAtas, baseContracts (+26 more)

### Community 1 - "container.ts"
Cohesion: 0.12
Nodes (39): Contratos de serviço, Task 3: Serviço de Formalização e Veredito de Warley (`FormalizationService`), AtaService, setup(), InMemoryAuditRepository, AuditRecorder, AuditService, InMemoryContractRepository (+31 more)

### Community 2 - "MaterialOrder"
Cohesion: 0.06
Nodes (44): Global Constraints, Plano de Implementação: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria, Task 1: Migração SQL e Modelo de Domínio de Pedidos de Materiais (`material_orders`), Task 2: Serviços de Domínio e Repositórios de Pedidos de Materiais, Task 3: Server Actions e Interfaces de Pedidos no Portal do Órgão e Fila de Warley, Task 4: Justificativa Obrigatória para Encerramento Incompleto (< 100%), Task 5: Trilha de Auditoria Multidimensional (Filtros Avançados no Serviço e Adapters), Task 6: Reformulação da Página de Relatórios e Tela de Auditoria com Abas e Filtros (+36 more)

### Community 3 - "detailed.ts"
Cohesion: 0.16
Nodes (21): pdf-lib, GET(), GET(), auditEvents(), buildDetailedReport(), date(), DetailedFilter, DetailedKind (+13 more)

### Community 4 - "processes.ts"
Cohesion: 0.08
Nodes (17): Task 2: Geração Automática do Próximo Número de Processo (`nextSequence`), ProcessActionsProps, AttachmentForProgress, DocumentRepository, StoragePort, Attachment, ProcessStatus, ATTACHMENT_PROGRESS_CRITERIA (+9 more)

### Community 5 - "vitest"
Cohesion: 0.09
Nodes (37): vitest, loadLookupsMock, loadScreenMock, loadScreenMock, loadLookupsMock, loadScreenMock, { loadScreenMock, loadLookupsMock }, activeAta() (+29 more)

### Community 6 - "Contract"
Cohesion: 0.17
Nodes (15): original, addAmendment(), ContractAmendment, ContractTerms, currentTerms(), elapsedPercent(), remainingDays(), ContractRepository (+7 more)

### Community 7 - "purchases/service.test.ts"
Cohesion: 0.07
Nodes (17): InMemoryAtaRepository, InMemoryDocumentRepository, InMemoryStorage, createProcessWithProgress(), Ctx, PDF, InMemoryInventoryRepository, InMemoryProcessRepository (+9 more)

### Community 8 - "inventory/service.ts"
Cohesion: 0.07
Nodes (48): none, classifyStockLevel(), CRITICAL_RATIO, reconciliationDifference(), StockLevel, stockLevelLabel, applyMovement(), availableOf() (+40 more)

### Community 9 - "pdf.ts"
Cohesion: 0.18
Nodes (21): ACTION_LABELS, auditDetails(), auditReportPdf(), ChartColor, ChartDatum, COLORS, createBase(), dateTime() (+13 more)

### Community 10 - "formalization.ts"
Cohesion: 0.10
Nodes (16): BASE_FORMALIZATION, MOCK_SUPPLIERS, contractedItemSchema, FormalizationStatus, formalizationStatuses, formalizationStatusSchema, HomologateFormalizationInput, homologateFormalizationSchema (+8 more)

### Community 11 - "identity.ts"
Cohesion: 0.11
Nodes (6): MembershipRepository, MembershipRecord, ProfileSummary, StaffCategory, CouncilRow, SupabaseMembershipRepository

### Community 12 - "public.forbid_mutation"
Cohesion: 0.04
Nodes (71): contract_ata_items_ata_item_id_idx, contract_ata_items_contract_id_idx, contract_ata_process_insert, contract_ata_process_update, contract_receipt_line_integrity, contract_receipt_lines_contract_idx, contracts_ata_id_idx, idx_ata_allocations_council_id (+63 more)

### Community 13 - "notifications.ts"
Cohesion: 0.17
Nodes (9): AlertEntityType, AlertMilestone, AlertSource, NotificationRepository, AppNotification, ExpiringItem, AlertRunSummary, markReadSchema (+1 more)

### Community 14 - "Tarefas"
Cohesion: 0.07
Nodes (28): Tarefas, UX-01 — Verificar isolamento E2E existente, UX-02 — Tornar compra/recebimento íntegros, UX-03 — Verificar policy e guards por serviço, UX-04 — Corrigir ajuste e linhas de solicitação, UX-05 — Expor encerramento de recebimento incompleto, UX-06 — Diferenciar falha, vazio e loading, UX-07 — Acessibilidade de abas e menu recolhido (+20 more)

### Community 16 - "purchases/service.ts"
Cohesion: 0.07
Nodes (41): buildStockEntrySources(), RECEIVABLE, StockEntryItem, Props, PurchaseRequest, PurchaseRequestEvent, RequestStatus, ReceiptItemResult (+33 more)

### Community 17 - "public.receive_purchase_request"
Cohesion: 0.06
Nodes (34): public.append_commitment_event(), public.save_ata(), public.save_contract(), trg_ata_commitments_immutable, trg_ata_extensions_immutable, trg_contract_amendments_immutable, public.append_commitment_event(), trg_ata_commitments_no_truncate (+26 more)

### Community 18 - "service-support.ts"
Cohesion: 0.09
Nodes (32): changeMeetingStatus(), MEETING_TRANSITIONS, MeetingStatus, ActionItem, actionItemSchema, changeMeetingStatusSchema, meetingDetailsSchema, MeetingMinutes (+24 more)

### Community 19 - "compact-document-row.tsx"
Cohesion: 0.09
Nodes (47): Task 2: Interface de Artefatos Adicionais no Drawer e na Página do Processo, Task 6: Painel Lateral (*Sheet*) de Anexagem Rápida em `/processos`, 4.3. Componente `ProcessAttachmentSheet` em `/processos`, ArchiveDocumentButton(), CompactDocumentFile, CompactDocumentRow(), handleDownload(), handleFileSelected() (+39 more)

### Community 20 - "package.json"
Cohesion: 0.12
Nodes (22): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.4.6, tailwindcss@^4, @tailwindcss/turbopack@^4, @types/node@^22.20.5, @types/react@^19 (+14 more)

### Community 21 - "simple-table.tsx"
Cohesion: 0.06
Nodes (74): Task 3: Reestruturação da Visão Geral em 4 KPIs Mestres e Grid 2 Colunas Balanceadas, columns, Kind, kinds, processRows, RouteFixture(), rows, titles (+66 more)

### Community 22 - "validity.ts"
Cohesion: 0.20
Nodes (11): ATA_INITIAL_YEARS, ATA_LEGAL_BASIS, ATA_MAX_EXTENSIONS, AtaExtension, AtaValidityStatus, ExtensionRequest, AtaView, AmendmentInput (+3 more)

### Community 23 - "lucide-react"
Cohesion: 0.06
Nodes (52): 5. Componentes existentes a reutilizar e mudanças propostas, @base-ui/react, lucide-react, react-dom, CouncilWorkspace(), CouncilWorkspaceProps, DashboardFilters(), DashboardFiltersProps (+44 more)

### Community 24 - "getSession"
Cohesion: 0.09
Nodes (21): Arquitetura (estado atual da implementação), Banco: privilégios e schema `private`, Concorrência e atomicidade, Jobs (Vercel Cron), Sessão e autenticação, Visão geral, GET(), Home() (+13 more)

### Community 25 - "unwrap"
Cohesion: 0.11
Nodes (8): SupabaseNotificationRepository, SupabaseRetentionRepository, SupabaseSupplierRepository, DatabaseError, isUniqueViolation(), toIso(), unwrap(), SupabaseJobRunRepository

### Community 26 - "plan-calendar.ts"
Cohesion: 0.05
Nodes (58): MonthDialog(), MonthDialogProps, Fact(), PlanDossierCard(), citedInstruments(), expiryFromText(), guardNatureza(), identifyPlanDate() (+50 more)

### Community 27 - "auth-stage.tsx"
Cohesion: 0.14
Nodes (13): AuthLayout(), LoginPage(), metadata, metadata, RecoveryPage(), metadata, PasswordPage(), NotFound() (+5 more)

### Community 28 - "navigation.ts"
Cohesion: 0.20
Nodes (15): ALL_ROLES, NAV_GROUPS, NAV_ITEMS, NavGroup, NavItem, STAFF_ROLES, CollapsedGroup(), ExpandedGroup() (+7 more)

### Community 29 - "Input"
Cohesion: 0.10
Nodes (33): CurrencyFixture(), AtaMaterialLine, AtaMaterialsValues(), buildDrafts(), parseMoney(), ProductField(), ProductFieldProps, exactProduct() (+25 more)

### Community 30 - "solicitacoes/[id]/page.tsx"
Cohesion: 0.14
Nodes (13): Content(), metadata, RequestPage(), PROCESS_FLOW_STEPS, REQUEST_FLOW_STEPS, REQUEST_LIFECYCLE, REQUEST_RAIL_ALIAS, requestRailKey() (+5 more)

### Community 31 - "react"
Cohesion: 0.08
Nodes (92): react, AdministrationPage(), Content(), LINKS, metadata, ACTION_LABEL, Content(), metadata (+84 more)

### Community 32 - "public.profiles"
Cohesion: 0.12
Nodes (32): public.administrative_processes, public.ata_allocations, public.ata_commitments, public.ata_extensions, public.ata_items, public.attachments, public.contract_amendments, public.contracts (+24 more)

### Community 33 - "fail"
Cohesion: 0.08
Nodes (13): 3.3. Repositório e Camada de Domínio, Council, Material, MeetingRepository, Meeting, MeetingService, AdministrativeProcess, RetentionService (+5 more)

### Community 34 - "toFortalezaDate"
Cohesion: 0.19
Nodes (14): AuditPage(), AuditPageProps, Content(), metadata, one(), ACTION_LABELS, AuditTrailFilters, AuditTrailTab() (+6 more)

### Community 35 - "public.correct_purchase_request"
Cohesion: 0.11
Nodes (16): trg_audit_logs_immutable, idx_administrative_processes_created_by, idx_audit_logs_actor_id, public.correct_purchase_request(), public.set_document_exception(), public.set_process_estimated_value(), public.set_process_validity_start_date(), public.set_process_contracting_mode() (+8 more)

### Community 36 - "atas/service.ts"
Cohesion: 0.10
Nodes (19): AtaBalance, CommitmentEventType, CommitRequest, computeAtaBalance(), CouncilAllocation, validateAllocations(), validateCommitment(), ataValidityStatus() (+11 more)

### Community 37 - "callback-app/app/page.tsx"
Cohesion: 0.16
Nodes (15): ComponentShowcase(), fixtureOrder, props, rows, MeetingDialog(), MeetingDialogProps, Sheet(), SheetClose() (+7 more)

### Community 38 - "20261102000006_fk_indexes.sql"
Cohesion: 0.04
Nodes (46): public.apply_stock_mutation(), public.save_purchase_request(), public.save_transfer(), trg_stock_movements_immutable, idx_attachments_council_id, idx_attachments_type_code, idx_attachments_uploaded_by, idx_councils_responsible_user_id (+38 more)

### Community 39 - "process-view.tsx"
Cohesion: 0.11
Nodes (21): PROCESS_TAB_IDS, ProcessTabId, ProcessViewProps, TabDefinition, ApprovalsTabRequest, LinkedAtaItem, LinkedContractItem, BASE_FORMALIZATION (+13 more)

### Community 40 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @base-ui/react@^1.9.0, gsap@^3.15.0, @gsap/react@^2.1.2, lucide-react@^1.66.0, mammoth@^1.13.0, next@16.4.6, pdf-lib@^1.17.1 (+11 more)

### Community 41 - "new-contract-form.tsx"
Cohesion: 0.12
Nodes (27): AtaValidityField(), applyStart(), onBrChange(), firstDayOfMonth(), QuickDateButton(), validStartDateFromInput(), matchPdfItems(), CloseContractForm() (+19 more)

### Community 42 - "suppliers/service.ts"
Cohesion: 0.20
Nodes (5): SupplierRepository, createSupplierSchema, Supplier, supplierFields, updateSupplierSchema

### Community 43 - "link-process-form.tsx"
Cohesion: 0.36
Nodes (9): ataStepFormAction(), createAtaFormAction(), linkAtaProcessFormAction(), optionalId(), processReturnPath(), readProcessItems(), setAllocationsFormAction(), toNumber() (+1 more)

### Community 44 - "public.record_meeting_evidence"
Cohesion: 0.14
Nodes (16): public.save_meeting(), idx_meeting_action_items_meeting_id, idx_meeting_action_items_responsible_id, idx_meetings_created_by, idx_meetings_minutes_registered_by, keep_meeting_task_completion, private.keep_meeting_task_completion(), public.meeting_attendance (+8 more)

### Community 45 - "extract-request/route.ts"
Cohesion: 0.16
Nodes (15): mammoth, xlsx, POST(), detectRequestDocument(), extractRequestDocumentText(), extractSpreadsheetText(), extractWordText(), RequestDocumentKind (+7 more)

### Community 46 - "SupabaseProcessRepository"
Cohesion: 0.29
Nodes (5): snapshotToJson(), SupabaseProcessRepository, toProcess(), toProcessChanges(), toIsoOrNull()

### Community 47 - "contracting-mode.ts"
Cohesion: 0.22
Nodes (10): FormalizationCardProps, FormalizationSupplier, ContractingTabProps, formalizationDraft(), FormalizationSource, InstrumentType, isProcessContractingMode(), needsAta() (+2 more)

### Community 48 - "apply_all.sql"
Cohesion: 0.06
Nodes (87): administrative_processes_responsible_id_idx, administrative_processes_responsible_membership, calendar_appointments_scope_date_idx, check_staff_membership, council_memberships_one_director, idx_administrative_processes_created_by, idx_attachments_council_id, idx_attachments_type_code (+79 more)

### Community 49 - "audit/service.ts"
Cohesion: 0.17
Nodes (11): AuditTrailTabProps, AuditRepository, parseDateRange(), AuditEntry, AuditFilter, AuditResult, NewAuditEntry, AuditRow (+3 more)

### Community 50 - "check-supabase.mjs"
Cohesion: 0.22
Nodes (7): admin, anon, bucket, env, opts, results, TABLES

### Community 51 - "authenticated-shell.tsx"
Cohesion: 0.21
Nodes (10): Global Constraints, Plano de Implementação: Onda 3 — Documentos Adicionais nos Processos, Centralização da Navegação e UI de Reuniões, Task 3: Centralização do Módulo Acompanhamento na Navegação Lateral, Task 4: Modernização de UI/UX do Módulo de Reuniões, Task 5: Consolidação Geral, `db:bundle`, `db:check`, Testes 100% e Build, AuthenticatedShell(), AppLayout(), AccessContext (+2 more)

### Community 52 - "lucide-react"
Cohesion: 0.13
Nodes (20): CalendarOrgFilter(), CalendarOrgFilterProps, hrefFor(), CalendarReportPanel(), CalendarReportPanelProps, CalendarioPage(), Content(), metadata (+12 more)

### Community 53 - "data-table-logic.ts"
Cohesion: 0.14
Nodes (25): DataTable(), DataTableColumn, DataTableProps, Cell, collator, compareValues(), filterAndSortTableRows(), FilterDefinition (+17 more)

### Community 54 - "email-delivery.ts"
Cohesion: 0.26
Nodes (6): digestMessage(), dispatchNotificationEmails(), EmailDispatchSummary, EmailMessage, EmailSender, groupByRecipient()

### Community 55 - "request-template.ts"
Cohesion: 0.16
Nodes (19): GET(), buildRequestExcelTemplate(), buildRequestWordTemplate(), escapeXml(), htmlTablesToMatrices(), ITEM_ALIASES, matchAlias(), normalizeHeader() (+11 more)

### Community 56 - "log"
Cohesion: 0.13
Nodes (14): GET, GET, GET, isCronAuthorized(), createCronHandler(), CronHandlerOptions, createResendSender(), createSupabaseJobRunRepository() (+6 more)

### Community 58 - "TransferRepository"
Cohesion: 0.27
Nodes (4): InMemoryTransferRepository, TransferRepository, Transfer, setup()

### Community 59 - "runAction"
Cohesion: 0.07
Nodes (54): zod, Option, MarkReadForm(), eventTypes, followUpInput, input, assignMembershipFormAction(), createCouncilFormAction() (+46 more)

### Community 60 - "identity/repository.memory.ts"
Cohesion: 0.15
Nodes (3): CouncilRepository, InMemoryCouncilRepository, InMemoryMembershipRepository

### Community 61 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 62 - "file-upload.tsx"
Cohesion: 0.14
Nodes (20): sanitizeFileName(), SIGNATURES, startsWith(), pdf, ValidatedFile, validateUpload(), attachmentIdSchema, isVisibleAttachment() (+12 more)

### Community 63 - "Auditoria de desempenho do Warley"
Cohesion: 0.18
Nodes (10): Arquitetura e caminho dos dados, Auditoria de desempenho do Warley, Diagnóstico executivo, Frontend, API e banco, Gargalos priorizados, IA, Implementação posterior à auditoria, Matriz de regressão (+2 more)

### Community 64 - "RetentionRepository"
Cohesion: 0.18
Nodes (6): InMemoryRetentionRepository, RetentionRepository, CleanupRun, RetentionAuthorization, RetentionHold, HoldRow

### Community 65 - "formatCurrency"
Cohesion: 0.11
Nodes (32): AtaBalancePanel(), AtaBalanceRow, AtaPage(), Content(), metadata, Content(), ContractPage(), metadata (+24 more)

### Community 66 - "Global Constraints"
Cohesion: 0.22
Nodes (8): Global Constraints, Plano de Implementação: Onda 1 — Estoque Bloqueado, Formalização, Economia e Usabilidade, Task 1: Migração SQL e Entidades de Domínio (Formalizações e Estoque Bloqueado), Task 2: Provisionamento Automático de Estoque Bloqueado pela Solicitação, Task 5: Fila de Veredito de Warley no Dashboard e Destaque de Economia no Portal do Gestor, Task 6: Segmentação de Estoque (Bloqueado, Pronto para Uso, Utilizado, % Liberado), Task 7: Ajustes Imediatos de Usabilidade (Botão Voltar, Visibilidade de Nova Solicitação e Termo Órgão), Task 8: Consolidação, Validação Geral e Empacotamento de Migrações

### Community 67 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 68 - "toast-store.ts"
Cohesion: 0.16
Nodes (15): geistMono, jakarta, metadata, RootLayout(), dismissToast(), emit(), EMPTY, listeners (+7 more)

### Community 69 - "orders.ts"
Cohesion: 0.21
Nodes (4): OrderItemRow, OrderRow, SupabaseMaterialOrderRepository, toOrder()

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
Cohesion: 0.12
Nodes (21): @supabase/supabase-js, ContractRow, FormalizationRow, BalanceRow, MaterialRow, SupabaseInventoryRepository, toMovement(), toNotification() (+13 more)

### Community 75 - "notifications/service.ts"
Cohesion: 0.35
Nodes (7): ALERT_MILESTONES, AlertCandidate, dedupKey(), DueAlert, reachedMilestone(), selectDueAlerts(), diffInDays()

### Community 76 - "processes/service.ts"
Cohesion: 0.21
Nodes (11): formatProcessNumber(), parseProcessNumber(), changeProcessStatus(), PROCESS_TRANSITIONS, changeProcessStatusSchema, classifyProcessSchema, CreateProcessInput, createProcessSchema (+3 more)

### Community 77 - "ActionForm"
Cohesion: 0.10
Nodes (44): RetentionForms(), MembershipForms(), Option, ProvisionCouncilForm(), StaffCategoryForm(), NewAtaForm(), Option, ProcessOption (+36 more)

### Community 78 - "formalizations/actions.ts"
Cohesion: 0.22
Nodes (15): on_auth_user_created, private.has_council_access(), private.has_council_role(), private.is_central_admin(), public.audit_logs, public.council_memberships, public.councils, public.handle_new_user() (+7 more)

### Community 79 - "import-pca-crcpi-2027.mjs"
Cohesion: 0.08
Nodes (40): assertOk(), buildNote(), cleanText(), contractingForm(), groupLabel(), loadEnv(), main(), moneyBr() (+32 more)

### Community 80 - "public.schedule_calendar_follow_up"
Cohesion: 0.31
Nodes (4): calendar_appointments_root_idx, calendar_appointments_source_idx, calendar_appointments_source_root_unique, public.schedule_calendar_follow_up()

### Community 81 - "app-shell.tsx"
Cohesion: 0.31
Nodes (7): NavigationFixture(), AppShell(), AppShellProps, getServerSidebarSnapshot(), getSidebarSnapshot(), subscribeSidebar(), PageReveal()

### Community 83 - "Proposta funcional — página inicial Warley Gestão Operacional"
Cohesion: 0.12
Nodes (15): 1. Diagnóstico da página atual, 2. Hierarquia proposta, 3. Wireframe detalhado, 4. Fluxos de acesso rápido, 6. Valores, estados e mensagens: salvaguardas, 7. Plano incremental, 8. Critérios de validação, Decisões para aprovação (+7 more)

### Community 84 - "identity.ts"
Cohesion: 0.39
Nodes (3): SupabaseCouncilRepository, toCouncil(), toRow()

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
Cohesion: 0.13
Nodes (14): 1. Visão Geral e Objetivos, 2. Requisitos e Casos de Uso, 3.1. Migração PostgreSQL / Supabase, 3.2. Serviços e Ações, 3. Modelo de Dados e Arquitetura, 4. Segurança, Permissões e Auditoria, 5. Estratégia de Testes, Especificação de Design: Onda 1 — Estoque Bloqueado, Formalização, Economia e Usabilidade (+6 more)

### Community 89 - "Arquitetura proposta"
Cohesion: 0.12
Nodes (15): Arquitetura proposta, Ações e integridade, Consultas, atualização e performance, Estados explícitos, Estrutura lógica existente a preservar, Formulários e acessibilidade, Indicadores e domínios, Integrações e segurança operacional (+7 more)

### Community 90 - "Proposta de experiência simplificada"
Cohesion: 0.14
Nodes (13): Decisões pendentes e salvaguardas, Diagnóstico, Exemplos de tela, Fluxos atuais versus proposta, Início proposto, Menu proposto, Nomes recomendados, Objetivo e limites (+5 more)

### Community 91 - "formalizations/actions.ts"
Cohesion: 0.33
Nodes (9): Task 4: Card de Formalização no Processo e Cálculo de Economia em Tempo Real, UX-16 — Baseline de testes e tipagem, handleQuickHomologate(), assertInstrumentsLinked(), homologateFormalizationAction(), parseMoney(), rejectFormalizationAction(), submitFormalizationFormAction() (+1 more)

### Community 92 - "time.ts"
Cohesion: 0.10
Nodes (37): AgendaBoard(), dateLabel(), FormState, hours, monthLabel(), MonthPlan, Option, Person (+29 more)

### Community 93 - "SupabasePurchaseRequestRepository"
Cohesion: 0.31
Nodes (3): AtomicDecision, SupabasePurchaseRequestRepository, toRequest()

### Community 94 - "pg_temp.act_as"
Cohesion: 0.12
Nodes (15): idx_material_order_items_material, idx_material_order_items_order, idx_material_orders_council, idx_material_orders_created_at, idx_material_orders_requested_by, idx_material_orders_status, public.material_order_items, public.material_orders (+7 more)

### Community 95 - "server/session.ts"
Cohesion: 0.09
Nodes (20): Conclusões classificadas e prioridade revisada, Diagnóstico validado de UX, Escopo e confiança, Fase 0 — capacidade e resultados finais, Limites e cobertura, Sistema e limites, Escopo e leitura das evidências, Fluxos atuais e ideais (+12 more)

### Community 96 - "@playwright/test"
Cohesion: 0.13
Nodes (10): evidence, routes, sanitizeText(), sanitizeUrl(), destinations, @playwright/test@^1.65.1, envFiles, envNames (+2 more)

### Community 97 - "cnpj.ts"
Cohesion: 0.73
Nodes (4): checkDigit(), formatCnpj(), isValidCnpj(), onlyDigits()

### Community 98 - "SupabasePurchaseRequestRepository"
Cohesion: 0.22
Nodes (5): SupabaseMeetingRepository, toMeeting(), toPayload(), toPayload(), callRpc()

### Community 99 - "groq.ts"
Cohesion: 0.13
Nodes (24): BriefingCard(), BriefingFallback(), BRIEFING_SYSTEM_PROMPT, BriefingFacts, briefingSchema, briefingUsesOnlyKnownNumbers(), buildBriefingFacts(), coerceBriefing() (+16 more)

### Community 100 - "concorrencia.sh"
Cohesion: 0.60
Nodes (4): PATH, reserve_client(), send_entry(), concorrencia.sh script

### Community 110 - "Fase 1 — Descoberta e Arquitetura (fonte da verdade)"
Cohesion: 0.17
Nodes (11): 10. Riscos, 1. Regras confirmadas (imutáveis sem decisão do usuário), 2. Decisões pendentes (bloqueios reais), 3. Hipóteses técnicas (documentadas), 4. Mapa de arquitetura, 5. Modelo relacional (núcleo, refinado), 6. Matriz de permissões (resumo), 7. Máquinas de estado (+3 more)

### Community 111 - "reunioes/page.tsx"
Cohesion: 0.23
Nodes (11): AttachmentRow, calendarHref(), Content(), detailHref(), MeetingCard(), MeetingsPage(), meetingStatus(), metadata (+3 more)

### Community 112 - "notification-destination.ts"
Cohesion: 0.36
Nodes (7): Lookup, notificationDestination(), NotificationReference, notificationResourceKey(), resolveNotificationDestinations(), ata, contract

### Community 113 - "orders/actions.ts"
Cohesion: 0.16
Nodes (15): handleApprove(), handleConfirmReject(), MaterialOrderForm(), handleSubmit(), resetForm(), approveMaterialOrderAction(), cancelMaterialOrderAction(), createMaterialOrderAction() (+7 more)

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
Cohesion: 0.08
Nodes (16): saveAppointment(), scheduleFollowUp(), ProcessFormalization, FormalizationRepository, FormalizationService, SavingsSummary, context(), Actor (+8 more)

### Community 119 - "analysis.ts"
Cohesion: 0.25
Nodes (11): generateReportAnalysis(), analysisSchema, auditSources(), fallbackReportAnalysis(), operationalSources(), parseReportAnalysis(), ReportAnalysis, ReportSource (+3 more)

### Community 120 - "SupabaseContractRepository"
Cohesion: 0.27
Nodes (3): SupabaseContractRepository, toContract(), toPayload()

### Community 121 - "Execução local, deploy e backups"
Cohesion: 0.25
Nodes (7): Aplicar o banco (migrations 0001–0007 + seed + bucket), Backups, Deploy (Vercel + Supabase), Execução local, deploy e backups, Local sem Docker (validação do SQL), Primeiro acesso (cadastro somente por convite, P7), Projeto Supabase e variáveis (estado real)

### Community 122 - "media-actions.ts"
Cohesion: 0.18
Nodes (15): MeetingFile(), getUrl(), AUDIO_TYPES, MeetingMediaPanel(), openSavedAudio(), saveAudio(), MeetingOption, confirmMeetingAudioAction() (+7 more)

### Community 123 - "Global Constraints"
Cohesion: 0.22
Nodes (8): Global Constraints, Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel" Implementation Plan, Task 1: Refatoração do componente compartilhado `KpiCard`, Task 2: Redesign Executivo do Briefing de IA (`BriefingCard`), Task 4: Refatoração da Barra de Atalhos Rápidos do Meu Painel (`ActionHub`), Task 5: Modal de Agendamento de Reuniões no Meu Painel (`MeetingDialog`), Task 6: Reestruturação do Meu Painel em 4 KPIs e Grid 2 Colunas Balanceadas, Task 7: Verificação Integrada de Qualidade (Testes, Typecheck e Build)

### Community 124 - "identity/service.ts"
Cohesion: 0.17
Nodes (13): formatWhatsapp(), onlyDigits(), parseWhatsapp(), WhatsappParse, STAFF_CATEGORIES, STAFF_CATEGORY_LABELS, assignMembershipSchema, councilFields (+5 more)

### Community 125 - "atas/extract-pdf/route.ts"
Cohesion: 0.10
Nodes (21): ai@^7.0.159, @ai-sdk/groq@^4.0.74, unpdf@^1.6.2, ai, @ai-sdk/groq, unpdf, POST(), POST() (+13 more)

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

### Community 134 - "retention/service.ts"
Cohesion: 0.20
Nodes (10): CLEANUP_WAIT_DAYS, CleanupDecision, CleanupInput, evaluateCleanupEligibility(), authorizationSchema, CleanupSummary, holdSchema, releaseHoldSchema (+2 more)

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

### Community 150 - "pdf/route.ts"
Cohesion: 0.47
Nodes (7): branding(), download(), GET(), calculateSavings(), demoCouncilIds(), hasOperationalData(), savingsForExport()

### Community 151 - "SupabaseDocumentRepository"
Cohesion: 0.33
Nodes (3): SupabaseDocumentRepository, toAttachment(), createSupabaseRepositories()

### Community 152 - "movement-form.tsx"
Cohesion: 0.17
Nodes (17): StockEntrySource, EntryFromProcessForm(), isLedgerType(), LedgerType, Line, MovementForm(), MovementFormProps, newLine() (+9 more)

### Community 154 - "SupabaseFormalizationRepository"
Cohesion: 0.31
Nodes (3): fromRow(), SupabaseFormalizationRepository, toRow()

### Community 155 - "ai-consent.test.ts"
Cohesion: 0.38
Nodes (6): GET(), audioPath(), claimed(), manager, mocks, work()

### Community 157 - "next"
Cohesion: 0.11
Nodes (5): nextConfig, next, metadata, NewCouncilPage(), CouncilPickerProps

### Community 159 - "bundle-migrations.mjs"
Cohesion: 0.33
Nodes (4): files, migrationsDir, outFile, root

### Community 160 - "module-insight.ts"
Cohesion: 0.50
Nodes (3): generateModuleInsight(), ModuleFact, ModuleInsightResult

### Community 161 - "atas.ts"
Cohesion: 0.17
Nodes (9): CommitmentEvent, AtaStatus, AtaRow, CommitmentRow, SupabaseAtaRepository, toAta(), toCommitment(), toPayload() (+1 more)

### Community 162 - "Roadmap de implementação"
Cohesion: 0.50
Nodes (3): Ordem e checkpoints, Regras, Roadmap de implementação

### Community 181 - "progress.ts"
Cohesion: 0.15
Nodes (22): Task 1: Migração SQL e Modelo de Domínio para Artefatos Adicionais (`OUTRO`), refreshCompletion(), buildSnapshot(), CompletionEvent, CompletionState, CompletionTransition, DocumentalSnapshot, effectiveProgressPercent() (+14 more)

### Community 197 - "identity/actions.ts"
Cohesion: 0.33
Nodes (10): credentialsSchema, emailSchema, homeForCurrentUser(), newPasswordSchema, requestPasswordRecoveryAction(), signInAction(), signOutAction(), updatePasswordAction() (+2 more)

## Knowledge Gaps
- **1 isolated node(s):** `PATH`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1020 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **33 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ok()` connect `ok` to `relatorios/page.tsx`, `container.ts`, `MaterialOrder`, `detailed.ts`, `processes.ts`, `vitest`, `Contract`, `purchases/service.test.ts`, `inventory/service.ts`, `retention/service.ts`, `identity.ts`, `notifications.ts`, `purchases/service.ts`, `service-support.ts`, `compact-document-row.tsx`, `simple-table.tsx`, `validity.ts`, `lucide-react`, `getSession`, `unwrap`, `ai-consent.test.ts`, `solicitacoes/[id]/page.tsx`, `react`, `module-insight.ts`, `fail`, `toFortalezaDate`, `atas.ts`, `atas/service.ts`, `suppliers/service.ts`, `SupabaseProcessRepository`, `lucide-react`, `runAction`, `identity/repository.memory.ts`, `file-upload.tsx`, `formatCurrency`, `db.ts`, `processes/service.ts`, `identity.ts`, `formalizations/actions.ts`, `SupabasePurchaseRequestRepository`, `groq.ts`, `reunioes/page.tsx`, `media-actions.ts`, `identity/service.ts`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **What connects `PATH` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `relatorios/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08139534883720931 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `relatorios/page.tsx`, `container.ts`, `MaterialOrder`, `detailed.ts`, `Contract`, `purchases/service.test.ts`, `inventory/service.ts`, `pdf.ts`, `formalization.ts`, `purchases/service.ts`, `service-support.ts`, `compact-document-row.tsx`, `package.json`, `simple-table.tsx`, `pdf/route.ts`, `lucide-react`, `movement-form.tsx`, `plan-calendar.ts`, `ai-consent.test.ts`, `navigation.ts`, `Input`, `module-insight.ts`, `fail`, `toFortalezaDate`, `atas/service.ts`, `callback-app/app/page.tsx`, `process-view.tsx`, `new-contract-form.tsx`, `extract-request/route.ts`, `contracting-mode.ts`, `progress.ts`, `email-delivery.ts`, `request-template.ts`, `log`, `data-table-logic.ts`, `file-upload.tsx`, `formatCurrency`, `callback-server.mjs`, `process-history.ts`, `notifications/service.ts`, `ActionForm`, `import-pca-crcpi-2027.mjs`, `formalizations/actions.ts`, `time.ts`, `server/session.ts`, `cnpj.ts`, `groq.ts`, `notification-destination.ts`, `orders/actions.ts`, `ok`, `analysis.ts`, `media-actions.ts`, `identity/service.ts`, `atas/extract-pdf/route.ts`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `container.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12215078901227353 - nodes in this community are weakly interconnected._
- **Why does `fail()` connect `fail` to `relatorios/page.tsx`, `container.ts`, `MaterialOrder`, `detailed.ts`, `processes.ts`, `vitest`, `Contract`, `purchases/service.test.ts`, `inventory/service.ts`, `retention/service.ts`, `identity.ts`, `notifications.ts`, `purchases/service.ts`, `service-support.ts`, `compact-document-row.tsx`, `validity.ts`, `getSession`, `unwrap`, `ai-consent.test.ts`, `react`, `atas.ts`, `atas/service.ts`, `suppliers/service.ts`, `SupabaseProcessRepository`, `lucide-react`, `runAction`, `identity/repository.memory.ts`, `file-upload.tsx`, `identity/actions.ts`, `db.ts`, `processes/service.ts`, `identity.ts`, `formalizations/actions.ts`, `SupabasePurchaseRequestRepository`, `groq.ts`, `reunioes/page.tsx`, `ok`, `media-actions.ts`, `identity/service.ts`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `MaterialOrder` be split into smaller, more focused modules?**
  _Cohesion score 0.05555555555555555 - nodes in this community are weakly interconnected._