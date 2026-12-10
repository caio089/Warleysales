# Graph Report - Warleysales  (2026-12-10)

## Corpus Check
- 631 files · ~311,873 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 2, .css 2, .example 1)

## Summary
- 3902 nodes · 13495 edges · 176 communities (136 shown, 40 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 463 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0037ed60`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- home-overview.test.tsx
- transfer.ts
- service-support.ts
- 20261102000006_fk_indexes.sql
- transfers/schemas.ts
- formatCurrency
- atas/service.ts
- vitest
- inventory/service.ts
- pdf-charts.ts
- MaterialOrder
- InMemoryAuditRepository
- public.forbid_mutation
- detailed-charts.ts
- Tarefas
- NotificationRepository
- PurchaseRequest
- public.receive_purchase_request
- inventory/repository.ts
- compact-document-row.tsx
- package.json
- documentation-tab.tsx
- formalizations/actions.ts
- Button
- report-download-grid.tsx
- unwrap
- ok
- email-delivery.ts
- process-attachment-sheet.tsx
- solicitacoes/[id]/page.tsx
- adapters/purchases.ts
- result.ts
- public.profiles
- parseInput
- ProcessFormalization
- public.correct_purchase_request
- container.ts
- navigation.ts
- groq.ts
- session-client.ts
- purchases/service.ts
- db.ts
- licitacoes-month.ts
- orders.ts
- public.record_meeting_evidence
- product-field.tsx
- plan-calendar.ts
- new-ata-form.tsx
- apply_all.sql
- audit/service.ts
- ref_node_fs
- identity.ts
- public.receive_purchase_request_for_selected_contract
- simple-table.tsx
- detailed.ts
- request-template.ts
- handler.ts
- calendar-report.ts
- auth-stage.tsx
- supabase/session.ts
- file-upload.tsx
- components.json
- import-pca-orgs-2027.mjs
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
- repositories.ts
- retention-forms.tsx
- MaterialOrderForm
- ActionForm
- 20261102000001_identity.sql
- import-pca-crcpi-2027.mjs
- public.schedule_calendar_follow_up
- Contract
- PDFReport
- movement-form.tsx
- analysis.ts
- scripts
- Especificação de Design: Vínculo Solicitação-Processo e Painel Rápido de Anexagem
- module-insight.ts
- 2. Requisitos e Casos de Uso
- Arquitetura proposta
- Proposta de experiência simplificada
- new-contract-form.tsx
- time.ts
- processes/service.ts
- pg_temp.act_as
- createSessionClient
- lucide-react
- db.ts
- orders/actions.ts
- Documento de Design Técnico: Onda 3 — Documentos Adicionais nos Processos, Centralização da Navegação e UI de Reuniões
- concorrencia.sh
- bundle-migrations.sh script
- vercel.json
- Fase 1 — Descoberta e Arquitetura (fonte da verdade)
- Global Constraints
- identity/service.ts
- identity/actions.ts
- Documento de Design Técnico: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria
- Documento de Design Técnico: Redesign Visual e Arquitetura em Abas da Página de Processos
- Global Constraints
- Plano de testes e validação UX
- InMemoryMembershipRepository
- detailed-filter.ts
- contracts/extract-pdf/route.ts
- Execução local, deploy e backups
- reunioes/page.tsx
- council-picker.tsx
- next.config.ts
- getSession
- Validação realmente executada
- process-attachment-sheet.tsx
- Global Constraints
- Checklist de execução
- Execução dos blocos 1 e 2
- processes.ts
- Pendências e limitações conhecidas
- Relatório de alterações recentes
- Plano de testes
- Graphify neste repositório
- E2E
- SupabaseMeetingRepository
- Avisos de vencimento por e-mail
- README.md
- app-shell.tsx
- AGENTS.md
- Relatórios em PDF
- 12-orgaos-e-empresas.md
- 02-permissoes.md
- 09-reunioes-audio.md
- 10-cadastro-contrato-pdf.md
- SupabaseContractRepository
- notification-destination.ts
- InMemoryNotificationRepository
- orders/schemas.ts
- formalization.ts
- whatsapp.ts
- callback-app/app/layout.tsx
- Global Constraints
- check-supabase.mjs
- Arquitetura (estado atual da implementação)
- public.spec.ts
- bundle-migrations.mjs
- ref_node_url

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
- `Task 3: Server Actions e Interfaces de Pedidos no Portal do Órgão e Fila de Warley` --references--> `MaterialOrderService`  [INFERRED]
  docs/superpowers/plans/2026-11-10-onda2-pedidos-justificativas-auditoria.md → src/modules/orders/service.ts
- `Task 2: Provisionamento Automático de Estoque Bloqueado pela Solicitação` --references--> `InventoryService`  [INFERRED]
  docs/superpowers/plans/2026-11-10-onda1-estoque-formalizacao-economia.md → src/modules/inventory/service.ts
- `Task 6: Segmentação de Estoque (Bloqueado, Pronto para Uso, Utilizado, % Liberado)` --references--> `InventoryService`  [INFERRED]
  docs/superpowers/plans/2026-11-10-onda1-estoque-formalizacao-economia.md → src/modules/inventory/service.ts
- `Sessão e autenticação` --references--> `resolveActorFromSession()`  [INFERRED]
  docs/01-arquitetura.md → src/server/supabase/session.ts

## Import Cycles
- None detected.

## Communities (176 total, 40 thin omitted)

### Community 0 - "home-overview.test.tsx"
Cohesion: 0.40
Nodes (4): baseAtas, baseContracts, baseDeliveries, baseStock

### Community 1 - "transfer.ts"
Cohesion: 0.21
Nodes (13): changeMeetingStatus(), MEETING_TRANSITIONS, changeProcessStatus(), PROCESS_TRANSITIONS, changeTransferStatus(), HOLDS_RESERVATION, receiveEffect(), stockEffectFor() (+5 more)

### Community 2 - "service-support.ts"
Cohesion: 0.11
Nodes (20): ContractRepository, addAmendmentSchema, closeContractSchema, ContractAtaItem, createContractSchema, linkContractProcessSchema, MeetingRepository, ActionItem (+12 more)

### Community 3 - "20261102000006_fk_indexes.sql"
Cohesion: 0.04
Nodes (46): public.apply_stock_mutation(), public.save_purchase_request(), public.save_transfer(), trg_stock_movements_immutable, idx_attachments_council_id, idx_attachments_type_code, idx_attachments_uploaded_by, idx_councils_responsible_user_id (+38 more)

### Community 4 - "transfers/schemas.ts"
Cohesion: 0.16
Nodes (11): TransferStatus, InMemoryTransferRepository, TransferRepository, advanceTransferSchema, requestTransferSchema, Transfer, TransferEvent, TransferItem (+3 more)

### Community 5 - "formatCurrency"
Cohesion: 0.06
Nodes (60): AtaBalancePanel(), AtaBalanceRow, buildAtaBalanceRows(), AtaPage(), Content(), metadata, BigStat(), ChartCard() (+52 more)

### Community 6 - "atas/service.ts"
Cohesion: 0.08
Nodes (27): AtaBalance, CommitmentEventType, CommitRequest, computeAtaBalance(), CouncilAllocation, validateAllocations(), validateCommitment(), ATA_INITIAL_YEARS (+19 more)

### Community 7 - "vitest"
Cohesion: 0.09
Nodes (50): vitest, loadLookupsMock, loadScreenMock, loadScreenMock, loadLookupsMock, loadScreenMock, { loadScreenMock, loadLookupsMock }, activeAta() (+42 more)

### Community 8 - "inventory/service.ts"
Cohesion: 0.13
Nodes (33): none, classifyStockLevel(), CRITICAL_RATIO, reconciliationDifference(), StockLevel, stockLevelLabel, applyMovement(), availableOf() (+25 more)

### Community 9 - "pdf-charts.ts"
Cohesion: 0.09
Nodes (52): pdf-lib, buildFallbackExecutiveInsights(), humanizeIndicatorLabel(), DetailedReport, computeColumnWidths(), DetailedPdfOptions, detailedReportPdf(), drawSectionHeading() (+44 more)

### Community 10 - "MaterialOrder"
Cohesion: 0.16
Nodes (6): MaterialOrderDialogProps, MaterialOrderFormProps, InMemoryMaterialOrderRepository, MaterialOrder, SupabaseMaterialOrderRepository, toOrder()

### Community 11 - "InMemoryAuditRepository"
Cohesion: 0.05
Nodes (13): InMemoryAtaRepository, InMemoryDocumentRepository, InMemoryStorage, createProcessWithProgress(), Ctx, PDF, setup(), InMemoryInventoryRepository (+5 more)

### Community 12 - "public.forbid_mutation"
Cohesion: 0.04
Nodes (71): contract_ata_items_ata_item_id_idx, contract_ata_items_contract_id_idx, contract_ata_process_insert, contract_ata_process_update, contract_receipt_line_integrity, contract_receipt_lines_contract_idx, contracts_ata_id_idx, idx_ata_allocations_council_id (+63 more)

### Community 13 - "detailed-charts.ts"
Cohesion: 0.33
Nodes (10): buildChartsForDetailedReport(), countByColumn(), formatMoneyShort(), HUMAN_LABELS, humanizeReportCell(), parseBrNumber(), sumByColumn(), CHART_PALETTE (+2 more)

### Community 14 - "Tarefas"
Cohesion: 0.06
Nodes (33): Ordem e checkpoints, Regras, Roadmap de implementação, Tarefas, UX-01 — Verificar isolamento E2E existente, UX-02 — Tornar compra/recebimento íntegros, UX-03 — Verificar policy e guards por serviço, UX-04 — Corrigir ajuste e linhas de solicitação (+25 more)

### Community 15 - "NotificationRepository"
Cohesion: 0.13
Nodes (15): ALERT_MILESTONES, AlertCandidate, AlertEntityType, AlertMilestone, dedupKey(), DueAlert, reachedMilestone(), selectDueAlerts() (+7 more)

### Community 16 - "PurchaseRequest"
Cohesion: 0.10
Nodes (14): Task 4: Justificativa Obrigatória para Encerramento Incompleto (< 100%), Props, changeRequestStatus(), PurchaseRequestStatus, PurchaseRequestRepository, PurchaseRequest, PurchaseRequestService, RequestRow (+6 more)

### Community 17 - "public.receive_purchase_request"
Cohesion: 0.06
Nodes (34): public.append_commitment_event(), public.save_ata(), public.save_contract(), trg_ata_commitments_immutable, trg_ata_extensions_immutable, trg_contract_amendments_immutable, public.append_commitment_event(), trg_ata_commitments_no_truncate (+26 more)

### Community 18 - "inventory/repository.ts"
Cohesion: 0.12
Nodes (20): MovementType, StockBalance, keyOf(), StockKey, StockMutation, StockRow, StockState, createMaterialSchema (+12 more)

### Community 19 - "compact-document-row.tsx"
Cohesion: 0.15
Nodes (28): Task 6: Painel Lateral (*Sheet*) de Anexagem Rápida em `/processos`, 4.3. Componente `ProcessAttachmentSheet` em `/processos`, ArchiveDocumentButton(), CompactDocumentFile, CompactDocumentRow(), handleDownload(), handleFileSelected(), uploadOne() (+20 more)

### Community 20 - "package.json"
Cohesion: 0.05
Nodes (47): eslintConfig, dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, gsap@^3.15.0, @gsap/react@^2.1.2, lucide-react@^1.66.0 (+39 more)

### Community 21 - "documentation-tab.tsx"
Cohesion: 0.21
Nodes (13): react-dom, buildInitialDrafts(), PriceResearchForm(), PriceResearchSummary(), DocumentationTabProps, isActiveDoc(), isArchivedDoc(), MANDATORY_DOCUMENT_CODES (+5 more)

### Community 22 - "formalizations/actions.ts"
Cohesion: 0.16
Nodes (20): Task 4: Card de Formalização no Processo e Cálculo de Economia em Tempo Real, CurrencyFixture(), AtaMaterialLine, AtaMaterialsValues(), buildDrafts(), parseMoney(), handleQuickHomologate(), assertInstrumentsLinked() (+12 more)

### Community 23 - "Button"
Cohesion: 0.06
Nodes (42): @base-ui/react, MembershipForms(), ProvisionCouncilForm(), AuthenticatedShell(), UnreadAlertsBadge(), CalendarOrgFilter(), CalendarOrgFilterProps, hrefFor() (+34 more)

### Community 24 - "report-download-grid.tsx"
Cohesion: 0.18
Nodes (18): REPORT_ICONS, ReportCollaboratorOption, ReportCouncilOption, ReportDownloadGrid(), ReportDownloadGridProps, scopeBadgeForCard(), DetailedKind, buildDetailedReportUrl() (+10 more)

### Community 25 - "unwrap"
Cohesion: 0.12
Nodes (8): toRow(), SupabaseNotificationRepository, SupabaseRetentionRepository, SupabaseSupplierRepository, isUniqueViolation(), toIso(), unwrap(), SupabaseJobRunRepository

### Community 26 - "ok"
Cohesion: 0.07
Nodes (11): Council, InventoryRepository, Material, parseProcessNumber(), SupplierRepository, Supplier, context(), authorize() (+3 more)

### Community 27 - "email-delivery.ts"
Cohesion: 0.20
Nodes (8): GET, digestMessage(), dispatchNotificationEmails(), EmailDispatchSummary, EmailMessage, EmailSender, groupByRecipient(), createResendSender()

### Community 28 - "process-attachment-sheet.tsx"
Cohesion: 0.13
Nodes (20): ComponentShowcase(), fixtureOrder, props, rows, MeetingDialog(), MeetingDialogProps, openProcessAttachment(), ProcessAttachmentSheet() (+12 more)

### Community 29 - "solicitacoes/[id]/page.tsx"
Cohesion: 0.05
Nodes (59): PROCESS_TAB_IDS, processTabFromSearch(), ProcessTabId, ProcessView(), handleTabKeyDown(), selectTab(), ProcessViewProps, TabDefinition (+51 more)

### Community 30 - "adapters/purchases.ts"
Cohesion: 0.23
Nodes (6): AtomicDecision, AtomicReceipt, LinkedRequestNotesRow, SupabasePurchaseRequestRepository, toRequest(), rpcOutcomeToResult()

### Community 31 - "result.ts"
Cohesion: 0.07
Nodes (103): next, react, AdministrationPage(), Content(), LINKS, metadata, ACTION_LABEL, Content() (+95 more)

### Community 32 - "public.profiles"
Cohesion: 0.12
Nodes (32): public.administrative_processes, public.ata_allocations, public.ata_commitments, public.ata_extensions, public.ata_items, public.attachments, public.contract_amendments, public.contracts (+24 more)

### Community 33 - "parseInput"
Cohesion: 0.10
Nodes (8): 3.3. Repositório e Camada de Domínio, Meeting, MeetingService, refreshCompletion(), AdministrativeProcess, guard(), internalError(), parseInput()

### Community 34 - "ProcessFormalization"
Cohesion: 0.31
Nodes (3): ProcessFormalization, FormalizationRepository, FormalizationService

### Community 35 - "public.correct_purchase_request"
Cohesion: 0.11
Nodes (16): trg_audit_logs_immutable, idx_administrative_processes_created_by, idx_audit_logs_actor_id, public.correct_purchase_request(), public.set_document_exception(), public.set_process_estimated_value(), public.set_process_validity_start_date(), public.set_process_contracting_mode() (+8 more)

### Community 36 - "container.ts"
Cohesion: 0.08
Nodes (39): Contratos de serviço, Task 3: Serviço de Formalização e Veredito de Warley (`FormalizationService`), Task 2: Geração Automática do Próximo Número de Processo (`nextSequence`), AtaService, AuditRecorder, InMemoryContractRepository, ContractService, ContractView (+31 more)

### Community 37 - "navigation.ts"
Cohesion: 0.13
Nodes (17): Task 3: Centralização do Módulo Acompanhamento na Navegação Lateral, Option, assignMembershipFormAction(), createCouncilFormAction(), removeMembershipFormAction(), setStaffCategoryFormAction(), updateCouncilFormAction(), STAFF_CATEGORIES (+9 more)

### Community 38 - "groq.ts"
Cohesion: 0.06
Nodes (46): 1. Diagnóstico da página atual, 2. Hierarquia proposta, 3. Wireframe detalhado, 4. Fluxos de acesso rápido, 7. Plano incremental, 8. Critérios de validação, Decisões para aprovação, Estoque e materiais (+38 more)

### Community 39 - "session-client.ts"
Cohesion: 0.22
Nodes (7): @supabase/ssr, ALLOWED_NEXT, GET(), createClient, config, proxy(), getSupabaseConfig()

### Community 40 - "purchases/service.ts"
Cohesion: 0.09
Nodes (33): buildStockEntrySources(), RECEIVABLE, StockEntryItem, PurchaseRequest, PurchaseRequestEvent, RequestStatus, ReceiptItemResult, ReceiptItemState (+25 more)

### Community 41 - "db.ts"
Cohesion: 0.16
Nodes (10): CommitmentEvent, AtaStatus, AtaRow, CommitmentRow, SupabaseAtaRepository, toAta(), toCommitment(), toPayload() (+2 more)

### Community 42 - "licitacoes-month.ts"
Cohesion: 0.24
Nodes (11): marksInMonth(), PLAN_YEAR, calendarPlanMonth(), dayLabel(), LicitacaoDoMes, LicitacaoMonthSource, licitacaoValueLabel(), licitacoesNoMes() (+3 more)

### Community 43 - "orders.ts"
Cohesion: 0.26
Nodes (5): MaterialOrderFilter, MaterialOrderRepository, MaterialOrderStatus, OrderItemRow, OrderRow

### Community 44 - "public.record_meeting_evidence"
Cohesion: 0.14
Nodes (16): public.save_meeting(), idx_meeting_action_items_meeting_id, idx_meeting_action_items_responsible_id, idx_meetings_created_by, idx_meetings_minutes_registered_by, keep_meeting_task_completion, private.keep_meeting_task_completion(), public.meeting_attendance (+8 more)

### Community 45 - "product-field.tsx"
Cohesion: 0.38
Nodes (7): ProductField(), ProductFieldProps, exactProduct(), filterProducts(), normalizeProductQuery(), ProductOption, options

### Community 46 - "plan-calendar.ts"
Cohesion: 0.12
Nodes (24): MonthDialog(), CalendarKind, calendarMarks(), CalendarMarksOptions, CalendarSource, conclusionMark(), countsByMonth(), daysInMonth() (+16 more)

### Community 47 - "new-ata-form.tsx"
Cohesion: 0.17
Nodes (15): matchPdfItems(), NewAtaForm(), Option, ProcessOption, RequestMaterial, suggestAtaNumber(), SupplierOption, ataStepFormAction() (+7 more)

### Community 48 - "apply_all.sql"
Cohesion: 0.06
Nodes (87): administrative_processes_responsible_id_idx, administrative_processes_responsible_membership, calendar_appointments_scope_date_idx, check_staff_membership, council_memberships_one_director, idx_administrative_processes_created_by, idx_attachments_council_id, idx_attachments_type_code (+79 more)

### Community 49 - "audit/service.ts"
Cohesion: 0.12
Nodes (17): Global Constraints, Plano de Implementação: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria, Task 2: Serviços de Domínio e Repositórios de Pedidos de Materiais, Task 3: Server Actions e Interfaces de Pedidos no Portal do Órgão e Fila de Warley, Task 5: Trilha de Auditoria Multidimensional (Filtros Avançados no Serviço e Adapters), Task 6: Reformulação da Página de Relatórios e Tela de Auditoria com Abas e Filtros, Task 7: Consolidação Geral, `db:bundle`, `db:check`, Testes 100% e Build, AuditRepository (+9 more)

### Community 50 - "ref_node_fs"
Cohesion: 0.17
Nodes (6): destinations, @playwright/test@^1.65.1, envFiles, envNames, isolatedEnv, @playwright/test

### Community 51 - "identity.ts"
Cohesion: 0.10
Nodes (9): MembershipRepository, MembershipRecord, ProfileSummary, StaffCategory, CouncilRow, SupabaseCouncilRepository, SupabaseMembershipRepository, toCouncil() (+1 more)

### Community 53 - "simple-table.tsx"
Cohesion: 0.04
Nodes (87): columns, Kind, kinds, processRows, RouteFixture(), rows, titles, cn (+79 more)

### Community 54 - "detailed.ts"
Cohesion: 0.36
Nodes (12): councilSpreadsPlanDays(), auditEvents(), buildDetailedReport(), date(), followedProcessIds(), inRange(), money(), n() (+4 more)

### Community 55 - "request-template.ts"
Cohesion: 0.09
Nodes (34): mammoth, xlsx, POST(), GET(), detectRequestDocument(), extractRequestDocumentText(), extractSpreadsheetText(), extractWordText() (+26 more)

### Community 56 - "handler.ts"
Cohesion: 0.10
Nodes (20): GET, GET, countUnreadAlerts, EntityCouncilRow, fetchAuthorizedIds(), NotificationReference, resolveReadableAlertTargets(), councilActor (+12 more)

### Community 57 - "calendar-report.ts"
Cohesion: 0.22
Nodes (7): CalendarReportPanelProps, MonthDialogProps, CalendarCouncilSummary, CalendarMonthSummary, CalendarReport, CalendarMark, MONTH_TITLE

### Community 58 - "auth-stage.tsx"
Cohesion: 0.16
Nodes (11): AuthLayout(), metadata, RecoveryPage(), metadata, PasswordPage(), NotFound(), AuthHeading(), AuthStage() (+3 more)

### Community 59 - "supabase/session.ts"
Cohesion: 0.29
Nodes (6): SessionState, MembershipRow, ProfileRow, mocks, CouncilRole, Membership

### Community 60 - "file-upload.tsx"
Cohesion: 0.32
Nodes (7): FileUpload(), handleFile(), handleFiles(), onDrop(), FileUploadProps, ItemStatus, UploadItem

### Community 61 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 62 - "import-pca-orgs-2027.mjs"
Cohesion: 0.25
Nodes (16): assertOk(), blockText(), buildNote(), clean(), closedEstimatedValue(), confirmIsolation(), env(), importOrg() (+8 more)

### Community 63 - "Auditoria de desempenho do Warley"
Cohesion: 0.20
Nodes (9): Auditoria de desempenho do Warley, Diagnóstico executivo, Frontend, API e banco, Gargalos priorizados, IA, Implementação posterior à auditoria, Matriz de regressão, Medições e limites (+1 more)

### Community 64 - "RetentionRepository"
Cohesion: 0.17
Nodes (6): InMemoryRetentionRepository, RetentionRepository, CleanupRun, RetentionAuthorization, RetentionHold, HoldRow

### Community 65 - "can"
Cohesion: 0.08
Nodes (50): zod, draftSchema, GET(), maxDuration, parseLocalInstant(), eventTypes, followUpInput, input (+42 more)

### Community 66 - "cnpj.ts"
Cohesion: 0.38
Nodes (7): checkDigit(), formatCnpj(), isValidCnpj(), onlyDigits(), createSupplierSchema, supplierFields, updateSupplierSchema

### Community 67 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 68 - "toast-store.ts"
Cohesion: 0.15
Nodes (16): geistMono, jakarta, metadata, RootLayout(), dismissToast(), emit(), EMPTY, listeners (+8 more)

### Community 69 - "MaterialOrder"
Cohesion: 0.21
Nodes (15): Task 1: Migração SQL e Modelo de Domínio de Pedidos de Materiais (`material_orders`), approveMaterialOrder(), approveOrder, cancelMaterialOrder(), cancelOrder, changeMaterialOrderStatus(), changeOrderStatus, createMaterialOrder() (+7 more)

### Community 70 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 71 - "callback-server.mjs"
Cohesion: 0.17
Nodes (8): app, auth, authState, build, handle, require, root, site

### Community 72 - "process-history.ts"
Cohesion: 0.36
Nodes (7): buildProcessHistory(), DOCUMENT_LABEL, documentPlacementDates(), documentTypeLabel(), ProcessHistoryInput, REQUEST_EVENT_TITLE, toIso()

### Community 73 - "Design Spec: Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel""
Cohesion: 0.11
Nodes (17): 1. Contexto e Problema, 2. Objetivos e Não-Objetivos, 3.1. Topo & Briefing Executivo de IA, 3.2. Régua de Métricas Estratégicas (4 KPIs Mestres), 3.3. Grid Balanceado em 2 Colunas (50 / 50), 3.4. Rodapé Limpo, 3. Especificação Detalhada da Página "Visão Geral" (`/dashboard`), 4.1. Topo & Barra de Atalhos Rápidos (+9 more)

### Community 74 - "repositories.ts"
Cohesion: 0.13
Nodes (6): fromRow(), SupabaseFormalizationRepository, SupabaseStorage, SupabaseTransferRepository, toTransfer(), createSupabaseRepositories()

### Community 75 - "retention-forms.tsx"
Cohesion: 0.57
Nodes (5): Option, authorizeDisposalFormAction(), done(), placeHoldFormAction(), releaseHoldFormAction()

### Community 76 - "MaterialOrderForm"
Cohesion: 0.33
Nodes (3): MaterialOrderForm(), handleSubmit(), resetForm()

### Community 77 - "ActionForm"
Cohesion: 0.11
Nodes (37): RetentionForms(), StaffCategoryForm(), EditCouncilForm(), NewCouncilForm(), metadata, NewCouncilPage(), AmendmentForm(), NewMaterialForm() (+29 more)

### Community 78 - "20261102000001_identity.sql"
Cohesion: 0.22
Nodes (15): on_auth_user_created, private.has_council_access(), private.has_council_role(), private.is_central_admin(), public.audit_logs, public.council_memberships, public.councils, public.handle_new_user() (+7 more)

### Community 79 - "import-pca-crcpi-2027.mjs"
Cohesion: 0.08
Nodes (40): assertOk(), buildNote(), cleanText(), contractingForm(), groupLabel(), loadEnv(), main(), moneyBr() (+32 more)

### Community 80 - "public.schedule_calendar_follow_up"
Cohesion: 0.31
Nodes (4): calendar_appointments_root_idx, calendar_appointments_source_idx, calendar_appointments_source_root_unique, public.schedule_calendar_follow_up()

### Community 81 - "Contract"
Cohesion: 0.14
Nodes (11): ExtensionRequest, original, addAmendment(), AmendmentInput, ContractAmendment, ContractTerms, currentTerms(), elapsedPercent() (+3 more)

### Community 83 - "movement-form.tsx"
Cohesion: 0.17
Nodes (17): StockEntrySource, EntryFromProcessForm(), isLedgerType(), LedgerType, Line, MovementForm(), MovementFormProps, newLine() (+9 more)

### Community 84 - "analysis.ts"
Cohesion: 0.30
Nodes (9): generateReportAnalysis(), analysisSchema, fallbackReportAnalysis(), operationalSources(), parseReportAnalysis(), ReportAnalysis, ReportSource, sources (+1 more)

### Community 85 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, db:bundle, db:check, db:seed-demo, dev, e2e, lint (+3 more)

### Community 86 - "Especificação de Design: Vínculo Solicitação-Processo e Painel Rápido de Anexagem"
Cohesion: 0.12
Nodes (15): 1. Visão Geral e Contexto, 2. Requisitos e Casos de Uso, 3.1. Banco de Dados (PostgreSQL / Supabase), 3.2. Sequenciamento de Processos (`nextProcessNumber`), 3. Arquitetura e Modelo de Dados, 4.1. Formulário em `/solicitacoes/nova`, 4.2. Card em `/solicitacoes/[id]`, 4. Design de Interface (UI/UX) (+7 more)

### Community 87 - "module-insight.ts"
Cohesion: 0.50
Nodes (3): generateModuleInsight(), ModuleFact, ModuleInsightResult

### Community 88 - "2. Requisitos e Casos de Uso"
Cohesion: 0.13
Nodes (14): 1. Visão Geral e Objetivos, 2. Requisitos e Casos de Uso, 3.1. Migração PostgreSQL / Supabase, 3.2. Serviços e Ações, 3. Modelo de Dados e Arquitetura, 4. Segurança, Permissões e Auditoria, 5. Estratégia de Testes, Especificação de Design: Onda 1 — Estoque Bloqueado, Formalização, Economia e Usabilidade (+6 more)

### Community 89 - "Arquitetura proposta"
Cohesion: 0.13
Nodes (14): Arquitetura proposta, Ações e integridade, Consultas, atualização e performance, Estados explícitos, Estrutura lógica existente a preservar, Formulários e acessibilidade, Indicadores e domínios, Integrações e segurança operacional (+6 more)

### Community 90 - "Proposta de experiência simplificada"
Cohesion: 0.14
Nodes (13): Decisões pendentes e salvaguardas, Diagnóstico, Exemplos de tela, Fluxos atuais versus proposta, Início proposto, Menu proposto, Nomes recomendados, Objetivo e limites (+5 more)

### Community 91 - "new-contract-form.tsx"
Cohesion: 0.13
Nodes (25): AtaValidityField(), applyStart(), onBrChange(), firstDayOfMonth(), QuickDateButton(), validStartDateFromInput(), CloseContractForm(), ContractAtaOption (+17 more)

### Community 92 - "time.ts"
Cohesion: 0.08
Nodes (44): AgendaBoard(), dateLabel(), FormState, hours, monthLabel(), MonthPlan, Option, Person (+36 more)

### Community 93 - "processes/service.ts"
Cohesion: 0.05
Nodes (61): sanitizeFileName(), SIGNATURES, startsWith(), pdf, ValidatedFile, validateUpload(), AttachmentForProgress, DocumentRepository (+53 more)

### Community 94 - "pg_temp.act_as"
Cohesion: 0.12
Nodes (15): idx_material_order_items_material, idx_material_order_items_order, idx_material_orders_council, idx_material_orders_created_at, idx_material_orders_requested_by, idx_material_orders_status, public.material_order_items, public.material_orders (+7 more)

### Community 95 - "createSessionClient"
Cohesion: 0.15
Nodes (12): Conclusões classificadas e prioridade revisada, Diagnóstico validado de UX, Escopo e confiança, Fase 0 — capacidade e resultados finais, Limites e cobertura, Sistema e limites, Escopo e leitura das evidências, Fluxos atuais e ideais (+4 more)

### Community 96 - "lucide-react"
Cohesion: 0.06
Nodes (56): 5. Componentes existentes a reutilizar e mudanças propostas, 6. Valores, estados e mensagens: salvaguardas, Task 3: Reestruturação da Visão Geral em 4 KPIs Mestres e Grid 2 Colunas Balanceadas, Task 4: Refatoração da Barra de Atalhos Rápidos do Meu Painel (`ActionHub`), Reutilização em painéis por perfil, lucide-react, ApprovalQueue(), PendingApprovalItem (+48 more)

### Community 97 - "db.ts"
Cohesion: 0.10
Nodes (19): @supabase/supabase-js, MeetingStatus, ContractRow, FormalizationRow, MeetingRow, SupabaseMeetingRepository, toMeeting(), toPayload() (+11 more)

### Community 98 - "orders/actions.ts"
Cohesion: 0.27
Nodes (12): handleApprove(), handleConfirmReject(), approveMaterialOrderAction(), cancelMaterialOrderAction(), createMaterialOrderAction(), extractCreatePayload(), extractOrderId(), extractRejectPayload() (+4 more)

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
Cohesion: 0.25
Nodes (7): Global Constraints, Plano de Implementação: Onda 3 — Documentos Adicionais nos Processos, Centralização da Navegação e UI de Reuniões, Task 1: Migração SQL e Modelo de Domínio para Artefatos Adicionais (`OUTRO`), Task 2: Interface de Artefatos Adicionais no Drawer e na Página do Processo, Task 4: Modernização de UI/UX do Módulo de Reuniões, Task 5: Consolidação Geral, `db:bundle`, `db:check`, Testes 100% e Build, loadProcessDocumentsAction()

### Community 112 - "identity/service.ts"
Cohesion: 0.29
Nodes (6): assignMembershipSchema, councilFields, createCouncilSchema, MembershipDirectory, removeMembershipSchema, updateCouncilSchema

### Community 113 - "identity/actions.ts"
Cohesion: 0.16
Nodes (12): credentialsSchema, emailSchema, homeForCurrentUser(), newPasswordSchema, requestPasswordRecoveryAction(), signInAction(), signOutAction(), updatePasswordAction() (+4 more)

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

### Community 119 - "detailed-filter.ts"
Cohesion: 0.47
Nodes (4): DetailedFilter, first(), kinds, parseDetailedFilter()

### Community 120 - "contracts/extract-pdf/route.ts"
Cohesion: 0.11
Nodes (19): ai@^7.0.159, @ai-sdk/groq@^4.0.74, unpdf@^1.6.2, ai, @ai-sdk/groq, unpdf, POST(), POST() (+11 more)

### Community 121 - "Execução local, deploy e backups"
Cohesion: 0.25
Nodes (7): Aplicar o banco (migrations 0001–0007 + seed + bucket), Backups, Deploy (Vercel + Supabase), Execução local, deploy e backups, Local sem Docker (validação do SQL), Primeiro acesso (cadastro somente por convite, P7), Projeto Supabase e variáveis (estado real)

### Community 122 - "reunioes/page.tsx"
Cohesion: 0.09
Nodes (36): MeetingFile(), getUrl(), MeetingMinutesEditor(), MeetingStatusEditor(), MeetingTaskEditor(), Option, AUDIO_TYPES, MeetingMediaPanel() (+28 more)

### Community 125 - "getSession"
Cohesion: 0.18
Nodes (19): Arquitetura e caminho dos dados, GET(), branding(), download(), GET(), GET(), Home(), RedirectHome() (+11 more)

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

### Community 131 - "processes.ts"
Cohesion: 0.18
Nodes (7): snapshotToJson(), SupabaseDocumentRepository, SupabaseProcessRepository, toAttachment(), toProcess(), toProcessChanges(), toIsoOrNull()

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

### Community 142 - "app-shell.tsx"
Cohesion: 0.16
Nodes (18): NavigationFixture(), NAV_ITEMS, NavItem, AppShell(), AppShellProps, getServerSidebarSnapshot(), getSidebarSnapshot(), subscribeSidebar() (+10 more)

### Community 150 - "SupabaseContractRepository"
Cohesion: 0.27
Nodes (3): SupabaseContractRepository, toContract(), toPayload()

### Community 151 - "notification-destination.ts"
Cohesion: 0.36
Nodes (7): Lookup, notificationDestination(), NotificationReference, notificationResourceKey(), resolveNotificationDestinations(), ata, contract

### Community 153 - "orders/schemas.ts"
Cohesion: 0.17
Nodes (11): ApproveMaterialOrderInput, approveMaterialOrderSchema, CancelMaterialOrderInput, cancelMaterialOrderSchema, CreateMaterialOrderInput, createMaterialOrderItemSchema, createMaterialOrderSchema, materialOrderStatuses (+3 more)

### Community 154 - "formalization.ts"
Cohesion: 0.05
Nodes (41): BASE_FORMALIZATION, MOCK_SUPPLIERS, ProcessActionsProps, GovernanceTab(), GovernanceTabProps, BASE_PROPS, LinkedProcessCardProps, formalizationDraft() (+33 more)

### Community 157 - "whatsapp.ts"
Cohesion: 0.48
Nodes (5): formatWhatsapp(), onlyDigits(), parseWhatsapp(), whatsappHref(), WhatsappParse

### Community 161 - "Global Constraints"
Cohesion: 0.22
Nodes (8): Global Constraints, Plano de Implementação: Onda 1 — Estoque Bloqueado, Formalização, Economia e Usabilidade, Task 1: Migração SQL e Entidades de Domínio (Formalizações e Estoque Bloqueado), Task 2: Provisionamento Automático de Estoque Bloqueado pela Solicitação, Task 5: Fila de Veredito de Warley no Dashboard e Destaque de Economia no Portal do Gestor, Task 6: Segmentação de Estoque (Bloqueado, Pronto para Uso, Utilizado, % Liberado), Task 7: Ajustes Imediatos de Usabilidade (Botão Voltar, Visibilidade de Nova Solicitação e Termo Órgão), Task 8: Consolidação, Validação Geral e Empacotamento de Migrações

### Community 162 - "check-supabase.mjs"
Cohesion: 0.22
Nodes (7): admin, anon, bucket, env, opts, results, TABLES

### Community 171 - "Arquitetura (estado atual da implementação)"
Cohesion: 0.29
Nodes (6): Arquitetura (estado atual da implementação), Banco: privilégios e schema `private`, Concorrência e atomicidade, Jobs (Vercel Cron), Sessão e autenticação, Visão geral

### Community 174 - "public.spec.ts"
Cohesion: 0.47
Nodes (4): evidence, routes, sanitizeText(), sanitizeUrl()

### Community 175 - "bundle-migrations.mjs"
Cohesion: 0.33
Nodes (4): files, migrationsDir, outFile, root

## Knowledge Gaps
- **1 isolated node(s):** `PATH`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1036 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **40 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ok()` connect `ok` to `transfer.ts`, `service-support.ts`, `processes.ts`, `formatCurrency`, `atas/service.ts`, `vitest`, `inventory/service.ts`, `InMemoryAuditRepository`, `NotificationRepository`, `PurchaseRequest`, `inventory/repository.ts`, `compact-document-row.tsx`, `formalizations/actions.ts`, `Button`, `unwrap`, `solicitacoes/[id]/page.tsx`, `adapters/purchases.ts`, `result.ts`, `parseInput`, `ProcessFormalization`, `container.ts`, `groq.ts`, `purchases/service.ts`, `db.ts`, `identity.ts`, `detailed.ts`, `can`, `MaterialOrder`, `Contract`, `module-insight.ts`, `processes/service.ts`, `lucide-react`, `db.ts`, `Global Constraints`, `identity/service.ts`, `identity/actions.ts`, `reunioes/page.tsx`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **What connects `PATH` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `service-support.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10695187165775401 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `home-overview.test.tsx`, `transfer.ts`, `formatCurrency`, `atas/service.ts`, `inventory/service.ts`, `pdf-charts.ts`, `InMemoryAuditRepository`, `app-shell.tsx`, `NotificationRepository`, `PurchaseRequest`, `compact-document-row.tsx`, `package.json`, `documentation-tab.tsx`, `formalizations/actions.ts`, `Button`, `notification-destination.ts`, `report-download-grid.tsx`, `formalization.ts`, `email-delivery.ts`, `process-attachment-sheet.tsx`, `solicitacoes/[id]/page.tsx`, `whatsapp.ts`, `ok`, `container.ts`, `navigation.ts`, `groq.ts`, `session-client.ts`, `purchases/service.ts`, `licitacoes-month.ts`, `product-field.tsx`, `plan-calendar.ts`, `new-ata-form.tsx`, `ref_node_url`, `simple-table.tsx`, `request-template.ts`, `handler.ts`, `calendar-report.ts`, `supabase/session.ts`, `can`, `cnpj.ts`, `MaterialOrder`, `process-history.ts`, `import-pca-crcpi-2027.mjs`, `Contract`, `movement-form.tsx`, `analysis.ts`, `module-insight.ts`, `new-contract-form.tsx`, `time.ts`, `processes/service.ts`, `lucide-react`, `orders/actions.ts`, `detailed-filter.ts`, `contracts/extract-pdf/route.ts`, `reunioes/page.tsx`, `getSession`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Should `20261102000006_fk_indexes.sql` be split into smaller, more focused modules?**
  _Cohesion score 0.042455536431440045 - nodes in this community are weakly interconnected._
- **Why does `next` connect `result.ts` to `formatCurrency`, `usuarios/novo/page.tsx`, `app-shell.tsx`, `compact-document-row.tsx`, `package.json`, `documentation-tab.tsx`, `formalizations/actions.ts`, `Button`, `atas/nova/page.tsx`, `process-attachment-sheet.tsx`, `solicitacoes/[id]/page.tsx`, `callback-app/app/layout.tsx`, `meu-conselho/page.tsx`, `(app)/processos/[id]/page.tsx`, `(app)/processos/novo/page.tsx`, `navigation.ts`, `groq.ts`, `session-client.ts`, `new-ata-form.tsx`, `simple-table.tsx`, `handler.ts`, `auth-stage.tsx`, `can`, `toast-store.ts`, `callback-server.mjs`, `retention-forms.tsx`, `ActionForm`, `movement-form.tsx`, `new-contract-form.tsx`, `time.ts`, `lucide-react`, `orders/actions.ts`, `identity/actions.ts`, `reunioes/page.tsx`, `council-picker.tsx`, `next.config.ts`, `getSession`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `formatCurrency` be split into smaller, more focused modules?**
  _Cohesion score 0.05679974034404414 - nodes in this community are weakly interconnected._