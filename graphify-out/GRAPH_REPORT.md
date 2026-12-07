# Graph Report - Warleysales  (2026-12-07)

## Corpus Check
- 631 files · ~307,644 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 2, .css 2, .example 1)

## Summary
- 3857 nodes · 13397 edges · 152 communities (124 shown, 28 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 463 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `01e3331d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- relatorios/page.tsx
- container.ts
- atomic-path.test.ts
- toFortalezaDate
- InMemoryAuditRepository
- db.ts
- Contract
- vitest
- inventory/service.ts
- pdf.ts
- formalization.ts
- identity.ts
- anon
- NotificationRepository
- Tarefas
- alert-source.ts
- purchases/service.ts
- public.receive_purchase_request
- service-support.ts
- compact-document-row.tsx
- package.json
- simple-table.tsx
- calendario/page.tsx
- lucide-react
- solicitacoes/[id]/page.tsx
- unwrap
- plan-calendar.ts
- Button
- navigation.ts
- formalizations/actions.ts
- request-facets.ts
- react
- public.profiles
- Result
- toFortalezaDate
- public.correct_purchase_request
- processes/service.ts
- callback-app/app/page.tsx
- public.receive_purchase_request
- process-view.tsx
- dependencies
- atas/service.ts
- suppliers/service.ts
- processes.ts
- public.record_meeting_evidence
- extract-request/route.ts
- report-download-grid.tsx
- flow-next-step.ts
- apply_all.sql
- audit/service.ts
- check-supabase.mjs
- identity/service.test.ts
- inventory.ts
- react-dom
- notifications/service.ts
- request-template.ts
- getServiceClient
- InMemoryPurchaseRequestRepository
- repositories.ts
- runAction
- formatCurrency
- components.json
- file-upload.tsx
- Auditoria de desempenho do Warley
- RetentionRepository
- contracting-tab.tsx
- cnpj.ts
- compilerOptions
- toast-store.ts
- MaterialOrder
- compilerOptions
- callback-server.mjs
- document-types.ts
- Design Spec: Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel"
- db.ts
- purchases/service.test.ts
- check-supabase.mjs
- ActionForm
- formalizations/actions.ts
- import-pca-crcpi-2027.mjs
- public.schedule_calendar_follow_up
- notification-destination.ts
- PDFReport
- Fluxos atuais e ideais
- scripts
- Especificação de Design: Vínculo Solicitação-Processo e Painel Rápido de Anexagem
- 2. Requisitos e Casos de Uso
- Arquitetura proposta
- Proposta de experiência simplificada
- time.ts
- Arquitetura (estado atual da implementação)
- 20261110000003_material_orders.sql
- server/session.ts
- Global Constraints
- groq.ts
- concorrencia.sh
- bundle-migrations.sh script
- vercel.json
- Fase 1 — Descoberta e Arquitetura (fonte da verdade)
- Documento de Design Técnico: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria
- Documento de Design Técnico: Redesign Visual e Arquitetura em Abas da Página de Processos
- Global Constraints
- Plano de testes e validação UX
- can
- analysis.ts
- Execução local, deploy e backups
- media-actions.ts
- dashboard/page.tsx
- whatsapp.ts
- atas/extract-pdf/route.ts
- Validação realmente executada
- process-attachment-sheet.tsx
- Global Constraints
- Checklist de execução
- Execução dos blocos 1 e 2
- Pendências e limitações conhecidas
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
- movement-form.tsx
- ProcessFormalization
- next
- atas.ts

## God Nodes (most connected - your core abstractions)
1. `ok()` - 304 edges
2. `fail()` - 235 edges
3. `Result` - 207 edges
4. `Actor` - 138 edges
5. `next` - 122 edges
6. `vitest` - 122 edges
7. `react` - 102 edges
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
- `Task 5: Trilha de Auditoria Multidimensional (Filtros Avançados no Serviço e Adapters)` --references--> `AuditFilter`  [INFERRED]
  docs/superpowers/plans/2026-11-10-onda2-pedidos-justificativas-auditoria.md → src/modules/audit/schemas.ts

## Import Cycles
- None detected.

## Communities (152 total, 28 thin omitted)

### Community 0 - "relatorios/page.tsx"
Cohesion: 0.09
Nodes (30): BigStat(), ChartCard(), HomeOverview(), HomeOverviewProps, PROCESS_BAR, PROCESS_LABEL, baseAtas, baseContracts (+22 more)

### Community 1 - "container.ts"
Cohesion: 0.15
Nodes (15): Contratos de serviço, ContractService, DocumentService, FormalizationService, CouncilService, NotificationService, ReportService, SupplierService (+7 more)

### Community 2 - "atomic-path.test.ts"
Cohesion: 0.11
Nodes (17): declared(), newProcess(), PDF, setup(), sha(), InMemoryDocumentRepository, InMemoryStorage, InMemoryProcessRepository (+9 more)

### Community 3 - "toFortalezaDate"
Cohesion: 0.12
Nodes (28): pdf-lib@^1.17.1, pdf-lib, GET(), GET(), GET(), Home(), RedirectHome(), auditEvents() (+20 more)

### Community 4 - "InMemoryAuditRepository"
Cohesion: 0.15
Nodes (20): InMemoryAtaRepository, setup(), InMemoryAuditRepository, AuditService, InMemoryContractRepository, FailingRepository, input, setup() (+12 more)

### Community 5 - "db.ts"
Cohesion: 0.12
Nodes (16): @supabase/supabase-js, MeetingStatus, FormalizationRow, MeetingRow, SupabaseMeetingRepository, toMeeting(), toPayload(), toNotification() (+8 more)

### Community 6 - "Contract"
Cohesion: 0.17
Nodes (17): original, addAmendment(), ContractAmendment, ContractTerms, currentTerms(), elapsedPercent(), remainingDays(), ContractRepository (+9 more)

### Community 7 - "vitest"
Cohesion: 0.11
Nodes (29): vitest, loadLookupsMock, loadScreenMock, loadScreenMock, loadLookupsMock, loadScreenMock, { loadScreenMock, loadLookupsMock }, activeAta() (+21 more)

### Community 8 - "inventory/service.ts"
Cohesion: 0.05
Nodes (56): Task 1: Migração SQL e Modelo de Domínio de Pedidos de Materiais (`material_orders`), Task 2: Serviços de Domínio e Repositórios de Pedidos de Materiais, calculateContractAtaValue(), none, classifyStockLevel(), CRITICAL_RATIO, reconciliationDifference(), StockLevel (+48 more)

### Community 9 - "pdf.ts"
Cohesion: 0.13
Nodes (29): branding(), download(), GET(), demoCouncilIds(), hasOperationalData(), savingsForExport(), ACTION_LABELS, auditDetails() (+21 more)

### Community 10 - "formalization.ts"
Cohesion: 0.14
Nodes (15): BASE_FORMALIZATION, MOCK_SUPPLIERS, SavingsPanel(), calculateSavings(), contractedItemSchema, formalizationStatuses, formalizationStatusSchema, HomologateFormalizationInput (+7 more)

### Community 11 - "identity.ts"
Cohesion: 0.10
Nodes (13): MembershipRepository, MembershipRecord, STAFF_CATEGORIES, STAFF_CATEGORY_LABELS, StaffCategory, CouncilRow, MembershipRow, SupabaseCouncilRepository (+5 more)

### Community 12 - "anon"
Cohesion: 0.06
Nodes (35): contract_receipt_line_integrity, private.business_error(), private.check_contract_ata_process(), private.check_contract_receipt_line(), public.append_commitment_event(), public.apply_stock_mutation(), public.approve_purchase_request(), public.ata_items (+27 more)

### Community 13 - "NotificationRepository"
Cohesion: 0.12
Nodes (8): digestMessage(), dispatchNotificationEmails(), EmailDispatchSummary, EmailMessage, EmailSender, groupByRecipient(), InMemoryNotificationRepository, NotificationRepository

### Community 14 - "Tarefas"
Cohesion: 0.06
Nodes (33): Ordem e checkpoints, Regras, Roadmap de implementação, Tarefas, UX-01 — Verificar isolamento E2E existente, UX-02 — Tornar compra/recebimento íntegros, UX-03 — Verificar policy e guards por serviço, UX-04 — Corrigir ajuste e linhas de solicitação (+25 more)

### Community 15 - "alert-source.ts"
Cohesion: 0.16
Nodes (7): RepositoryAlertSource, AlertEntityType, AlertMilestone, AlertSource, AppNotification, ExpiringItem, NotificationRow

### Community 16 - "purchases/service.ts"
Cohesion: 0.06
Nodes (42): Task 4: Justificativa Obrigatória para Encerramento Incompleto (< 100%), buildStockEntrySources(), RECEIVABLE, StockEntryItem, Props, AtaView, ContractView, ProcessView (+34 more)

### Community 17 - "public.receive_purchase_request"
Cohesion: 0.04
Nodes (50): public.append_commitment_event(), public.apply_stock_mutation(), public.save_ata(), public.save_contract(), public.save_transfer(), trg_ata_commitments_immutable, trg_ata_extensions_immutable, trg_contract_amendments_immutable (+42 more)

### Community 18 - "service-support.ts"
Cohesion: 0.06
Nodes (40): createMaterialSchema, registerMovementSchema, setMinimumSchema, changeMeetingStatus(), MEETING_TRANSITIONS, MeetingRepository, ActionItem, actionItemSchema (+32 more)

### Community 19 - "compact-document-row.tsx"
Cohesion: 0.07
Nodes (50): Task 2: Interface de Artefatos Adicionais no Drawer e na Página do Processo, Task 6: Painel Lateral (*Sheet*) de Anexagem Rápida em `/processos`, 4.3. Componente `ProcessAttachmentSheet` em `/processos`, ArchiveDocumentButton(), CompactDocumentFile, CompactDocumentRow(), handleDownload(), handleFileSelected() (+42 more)

### Community 20 - "package.json"
Cohesion: 0.12
Nodes (22): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.4.6, tailwindcss@^4, @tailwindcss/turbopack@^4, @types/node@^22.20.5, @types/react@^19 (+14 more)

### Community 21 - "simple-table.tsx"
Cohesion: 0.06
Nodes (76): ApprovalQueue(), ApprovalQueueProps, DashboardAlertItem, DeliveriesSummaryPanel(), StatusDistribution(), DICTS, MeetingsOverview(), PanelShell() (+68 more)

### Community 22 - "calendario/page.tsx"
Cohesion: 0.17
Nodes (14): CalendarOrgFilter(), CalendarOrgFilterProps, hrefFor(), CalendarReportPanel(), CalendarReportPanelProps, CalendarioPage(), Content(), metadata (+6 more)

### Community 23 - "lucide-react"
Cohesion: 0.07
Nodes (39): 5. Componentes existentes a reutilizar e mudanças propostas, 6. Valores, estados e mensagens: salvaguardas, Reutilização em painéis por perfil, lucide-react, CouncilWorkspace(), CouncilWorkspaceProps, OrderQueue(), handleApprove() (+31 more)

### Community 24 - "solicitacoes/[id]/page.tsx"
Cohesion: 0.14
Nodes (13): Content(), metadata, RequestPage(), PROCESS_FLOW_STEPS, REQUEST_FLOW_STEPS, REQUEST_LIFECYCLE, REQUEST_RAIL_ALIAS, requestRailKey() (+5 more)

### Community 25 - "unwrap"
Cohesion: 0.11
Nodes (9): fromRow(), SupabaseFormalizationRepository, toRow(), SupabaseNotificationRepository, SupabaseRetentionRepository, SupabaseSupplierRepository, isUniqueViolation(), toIso() (+1 more)

### Community 26 - "plan-calendar.ts"
Cohesion: 0.09
Nodes (34): MonthDialog(), MonthDialogProps, weekdays, CalendarKind, CalendarMark, calendarMarks(), CalendarMarksOptions, CalendarSource (+26 more)

### Community 27 - "Button"
Cohesion: 0.06
Nodes (53): class-variance-authority@^0.7.1, @base-ui/react, class-variance-authority, cn, MembershipForms(), Option, ProvisionCouncilForm(), auctionLabel() (+45 more)

### Community 28 - "navigation.ts"
Cohesion: 0.05
Nodes (51): Global Constraints, Plano de Implementação: Onda 3 — Documentos Adicionais nos Processos, Centralização da Navegação e UI de Reuniões, Task 3: Centralização do Módulo Acompanhamento na Navegação Lateral, Task 4: Modernização de UI/UX do Módulo de Reuniões, Task 5: Consolidação Geral, `db:bundle`, `db:check`, Testes 100% e Build, NavigationFixture(), AuthenticatedShell(), UnreadAlertsBadge() (+43 more)

### Community 29 - "formalizations/actions.ts"
Cohesion: 0.11
Nodes (26): Global Constraints, Plano de Implementação: Onda 1 — Estoque Bloqueado, Formalização, Economia e Usabilidade, Task 1: Migração SQL e Entidades de Domínio (Formalizações e Estoque Bloqueado), Task 2: Provisionamento Automático de Estoque Bloqueado pela Solicitação, Task 4: Card de Formalização no Processo e Cálculo de Economia em Tempo Real, Task 5: Fila de Veredito de Warley no Dashboard e Destaque de Economia no Portal do Gestor, Task 6: Segmentação de Estoque (Bloqueado, Pronto para Uso, Utilizado, % Liberado), Task 7: Ajustes Imediatos de Usabilidade (Botão Voltar, Visibilidade de Nova Solicitação e Termo Órgão) (+18 more)

### Community 30 - "request-facets.ts"
Cohesion: 0.16
Nodes (20): citedInstruments(), expiryFromText(), guardNatureza(), identifyPlanDate(), joinedNotes(), MONTH_NAME, MONTH_ORDER, NATUREZA_ORDER (+12 more)

### Community 31 - "react"
Cohesion: 0.07
Nodes (98): react, AuditPage(), AuditPageProps, Content(), metadata, one(), AdministrationPage(), Content() (+90 more)

### Community 32 - "public.profiles"
Cohesion: 0.11
Nodes (33): public.administrative_processes, public.ata_allocations, public.ata_commitments, public.ata_extensions, public.ata_items, public.attachments, public.contract_amendments, public.contracts (+25 more)

### Community 33 - "Result"
Cohesion: 0.10
Nodes (14): PriceRegistrationAta, saveAppointment(), scheduleFollowUp(), Meeting, MeetingService, saveProcessContractingMode(), documentExceptionAction(), saveProcessValidityStartDate() (+6 more)

### Community 34 - "toFortalezaDate"
Cohesion: 0.26
Nodes (9): ACTION_LABELS, AuditTrailFilters, AuditTrailTab(), AuditTrailTabProps, ENTITY_LABELS, extractJustificationOrDetails(), formatActionLabel(), formatEntityLabel() (+1 more)

### Community 35 - "public.correct_purchase_request"
Cohesion: 0.06
Nodes (25): trg_audit_logs_immutable, idx_administrative_processes_created_by, idx_audit_logs_actor_id, public.v_process_progress, notifications_pending_email_idx, public.record_notification_email_failure(), public.correct_purchase_request(), public.set_process_estimated_value() (+17 more)

### Community 36 - "processes/service.ts"
Cohesion: 0.04
Nodes (62): Task 3: Serviço de Formalização e Veredito de Warley (`FormalizationService`), Task 1: Migração SQL e Modelo de Domínio para Artefatos Adicionais (`OUTRO`), Task 2: Geração Automática do Próximo Número de Processo (`nextSequence`), 3.2. Serviços e Ações, 3.3. Repositório e Camada de Domínio, AuditRecorder, AttachmentForProgress, DocumentRepository (+54 more)

### Community 37 - "callback-app/app/page.tsx"
Cohesion: 0.09
Nodes (32): ComponentShowcase(), fixtureOrder, props, rows, MeetingDialog(), MeetingDialogProps, openProcessAttachment(), ProcessAttachmentSheet() (+24 more)

### Community 38 - "public.receive_purchase_request"
Cohesion: 0.06
Nodes (26): public.save_purchase_request(), idx_purchase_request_events_actor_id, idx_purchase_request_items_ata_item_id, idx_purchase_request_items_material_id, idx_purchase_requests_created_by, private.next_request_event_position(), public.cancel_purchase_request(), idx_purchase_requests_process_id (+18 more)

### Community 39 - "process-view.tsx"
Cohesion: 0.13
Nodes (22): PROCESS_TAB_IDS, processTabFromSearch(), ProcessTabId, ProcessView(), handleTabKeyDown(), selectTab(), ProcessViewProps, TabDefinition (+14 more)

### Community 40 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @base-ui/react@^1.9.0, cn@^0.5.2, gsap@^3.15.0, @gsap/react@^2.1.2, lucide-react@^1.66.0, mammoth@^1.13.0, next@16.4.6 (+11 more)

### Community 41 - "atas/service.ts"
Cohesion: 0.10
Nodes (27): AtaBalance, CommitmentEvent, CommitmentEventType, CommitRequest, computeAtaBalance(), CouncilAllocation, validateAllocations(), validateCommitment() (+19 more)

### Community 42 - "suppliers/service.ts"
Cohesion: 0.27
Nodes (5): SupplierRepository, createSupplierSchema, Supplier, supplierFields, updateSupplierSchema

### Community 43 - "processes.ts"
Cohesion: 0.18
Nodes (7): snapshotToJson(), SupabaseDocumentRepository, SupabaseProcessRepository, toAttachment(), toProcess(), toProcessChanges(), toIsoOrNull()

### Community 44 - "public.record_meeting_evidence"
Cohesion: 0.14
Nodes (16): public.save_meeting(), idx_meeting_action_items_meeting_id, idx_meeting_action_items_responsible_id, idx_meetings_created_by, idx_meetings_minutes_registered_by, keep_meeting_task_completion, private.keep_meeting_task_completion(), public.meeting_attendance (+8 more)

### Community 45 - "extract-request/route.ts"
Cohesion: 0.16
Nodes (15): mammoth, xlsx, POST(), detectRequestDocument(), extractRequestDocumentText(), extractSpreadsheetText(), extractWordText(), RequestDocumentKind (+7 more)

### Community 46 - "report-download-grid.tsx"
Cohesion: 0.18
Nodes (20): first(), ReportCentral(), REPORT_ICONS, ReportCollaboratorOption, ReportCouncilOption, ReportDownloadGrid(), ReportDownloadGridProps, scopeBadgeForCard() (+12 more)

### Community 47 - "flow-next-step.ts"
Cohesion: 0.14
Nodes (20): ProcessActionsProps, ActionControl(), EYEBROW_CLASSES, FlowNextStepBanner(), TONE_CLASSES, ProcessContractingMode, buildSteps(), calendarHref() (+12 more)

### Community 48 - "apply_all.sql"
Cohesion: 0.03
Nodes (128): administrative_processes_responsible_id_idx, administrative_processes_responsible_membership, calendar_appointments_scope_date_idx, check_staff_membership, contract_ata_items_ata_item_id_idx, contract_ata_items_contract_id_idx, contract_ata_process_insert, contract_ata_process_update (+120 more)

### Community 49 - "audit/service.ts"
Cohesion: 0.18
Nodes (10): AuditRepository, parseDateRange(), AuditEntry, AuditFilter, AuditResult, NewAuditEntry, AuditRow, parseDateRange() (+2 more)

### Community 50 - "check-supabase.mjs"
Cohesion: 0.09
Nodes (14): evidence, routes, sanitizeText(), sanitizeUrl(), destinations, @playwright/test@^1.65.1, envFiles, envNames (+6 more)

### Community 51 - "identity/service.test.ts"
Cohesion: 0.14
Nodes (3): InMemoryCouncilRepository, InMemoryMembershipRepository, base

### Community 52 - "inventory.ts"
Cohesion: 0.16
Nodes (12): StockBalance, keyOf(), StockKey, StockMutation, StockRow, StockState, MovementRecord, ReconciliationIssue (+4 more)

### Community 53 - "react-dom"
Cohesion: 0.11
Nodes (22): columns, Kind, kinds, processRows, RouteFixture(), rows, titles, react-dom (+14 more)

### Community 54 - "notifications/service.ts"
Cohesion: 0.23
Nodes (11): ExtensionRequest, AmendmentInput, ALERT_MILESTONES, AlertCandidate, dedupKey(), DueAlert, reachedMilestone(), selectDueAlerts() (+3 more)

### Community 55 - "request-template.ts"
Cohesion: 0.16
Nodes (19): GET(), buildRequestExcelTemplate(), buildRequestWordTemplate(), escapeXml(), htmlTablesToMatrices(), ITEM_ALIASES, matchAlias(), normalizeHeader() (+11 more)

### Community 56 - "getServiceClient"
Cohesion: 0.08
Nodes (31): GET, GET, draftSchema, GET(), maxDuration, GET, provisionCouncilAccess(), schema (+23 more)

### Community 57 - "InMemoryPurchaseRequestRepository"
Cohesion: 0.07
Nodes (5): InMemoryMeetingRepository, MeetingDetails, InMemoryPurchaseRequestRepository, InMemoryTransferRepository, setup()

### Community 58 - "repositories.ts"
Cohesion: 0.18
Nodes (4): SupabaseStorage, SupabaseTransferRepository, toTransfer(), createSupabaseRepositories()

### Community 59 - "runAction"
Cohesion: 0.05
Nodes (74): 3.1 Encerramento de Processo com Documentação Parcial, 3.2 Recebimento de Materiais com Saldo Pendente, 3. Subsistema 2: Justificativas para Conclusão Incompleta (< 100%), zod, Option, ataStepFormAction(), createAtaFormAction(), linkAtaProcessFormAction() (+66 more)

### Community 60 - "formatCurrency"
Cohesion: 0.13
Nodes (23): AtaBalancePanel(), buildAtaBalanceRows(), AtaPage(), Content(), metadata, CloseContractForm(), Content(), ContractPage() (+15 more)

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
Cohesion: 0.19
Nodes (6): InMemoryRetentionRepository, RetentionRepository, CleanupRun, RetentionAuthorization, RetentionHold, HoldRow

### Community 65 - "contracting-tab.tsx"
Cohesion: 0.15
Nodes (18): AtaBalanceRow, FormalizationCardProps, FormalizationSupplier, ContractingTab(), ContractingTabProps, LinkedAtaItem, BASE_FORMALIZATION, MOCK_ATAS (+10 more)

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
Cohesion: 0.10
Nodes (18): MaterialOrderFilter, ApproveMaterialOrderInput, approveMaterialOrderSchema, CancelMaterialOrderInput, cancelMaterialOrderSchema, CreateMaterialOrderInput, createMaterialOrderItemSchema, createMaterialOrderSchema (+10 more)

### Community 70 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 71 - "callback-server.mjs"
Cohesion: 0.12
Nodes (10): nextConfig, repoRoot, app, auth, authState, build, handle, require (+2 more)

### Community 72 - "document-types.ts"
Cohesion: 0.15
Nodes (15): buildProcessHistory(), DOCUMENT_LABEL, documentPlacementDates(), documentTypeLabel(), ProcessHistoryInput, REQUEST_EVENT_TITLE, toIso(), ADDITIONAL_DOCUMENT_TYPE_CODES (+7 more)

### Community 73 - "Design Spec: Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel""
Cohesion: 0.11
Nodes (17): 1. Contexto e Problema, 2. Objetivos e Não-Objetivos, 3.1. Topo & Briefing Executivo de IA, 3.2. Régua de Métricas Estratégicas (4 KPIs Mestres), 3.3. Grid Balanceado em 2 Colunas (50 / 50), 3.4. Rodapé Limpo, 3. Especificação Detalhada da Página "Visão Geral" (`/dashboard`), 4.1. Topo & Barra de Atalhos Rápidos (+9 more)

### Community 74 - "db.ts"
Cohesion: 0.12
Nodes (13): AtomicDecision, AtomicReceipt, ContractRow, SupabaseContractRepository, toContract(), toPayload(), LinkedRequestNotesRow, SupabasePurchaseRequestRepository (+5 more)

### Community 75 - "purchases/service.test.ts"
Cohesion: 0.29
Nodes (8): { createUser }, requestInReview(), approver(), ataItem(), manager(), stockOf(), submitted(), specialDeleter()

### Community 76 - "check-supabase.mjs"
Cohesion: 0.22
Nodes (7): admin, anon, bucket, env, opts, results, TABLES

### Community 77 - "ActionForm"
Cohesion: 0.11
Nodes (39): RetentionForms(), StaffCategoryForm(), NewAtaForm(), Option, ProcessOption, RequestMaterial, suggestAtaNumber(), SupplierOption (+31 more)

### Community 78 - "formalizations/actions.ts"
Cohesion: 0.36
Nodes (12): on_auth_user_created, private.has_council_access(), private.has_council_role(), private.is_central_admin(), public.audit_logs, public.council_memberships, public.councils, public.handle_new_user() (+4 more)

### Community 79 - "import-pca-crcpi-2027.mjs"
Cohesion: 0.08
Nodes (40): assertOk(), buildNote(), cleanText(), contractingForm(), groupLabel(), loadEnv(), main(), moneyBr() (+32 more)

### Community 80 - "public.schedule_calendar_follow_up"
Cohesion: 0.31
Nodes (4): calendar_appointments_root_idx, calendar_appointments_source_idx, calendar_appointments_source_root_unique, public.schedule_calendar_follow_up()

### Community 81 - "notification-destination.ts"
Cohesion: 0.36
Nodes (6): Lookup, NotificationReference, notificationResourceKey(), resolveNotificationDestinations(), ata, contract

### Community 83 - "Fluxos atuais e ideais"
Cohesion: 0.33
Nodes (5): Escopo e leitura das evidências, Fluxos atuais e ideais, Fluxos por módulo e rota, Limites, prioridade e aceitação global, Perfis e regras transversais

### Community 85 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, db:bundle, db:check, db:seed-demo, dev, e2e, lint (+3 more)

### Community 86 - "Especificação de Design: Vínculo Solicitação-Processo e Painel Rápido de Anexagem"
Cohesion: 0.12
Nodes (15): 1. Visão Geral e Contexto, 2. Requisitos e Casos de Uso, 3.1. Banco de Dados (PostgreSQL / Supabase), 3.2. Sequenciamento de Processos (`nextProcessNumber`), 3. Arquitetura e Modelo de Dados, 4.1. Formulário em `/solicitacoes/nova`, 4.2. Card em `/solicitacoes/[id]`, 4. Design de Interface (UI/UX) (+7 more)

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
Cohesion: 0.07
Nodes (56): AtaValidityField(), applyStart(), onBrChange(), firstDayOfMonth(), QuickDateButton(), validStartDateFromInput(), matchPdfItems(), AgendaBoard() (+48 more)

### Community 93 - "Arquitetura (estado atual da implementação)"
Cohesion: 0.29
Nodes (6): Arquitetura (estado atual da implementação), Banco: privilégios e schema `private`, Concorrência e atomicidade, Jobs (Vercel Cron), Sessão e autenticação, Visão geral

### Community 94 - "20261110000003_material_orders.sql"
Cohesion: 0.42
Nodes (8): idx_material_order_items_material, idx_material_order_items_order, idx_material_orders_council, idx_material_orders_created_at, idx_material_orders_requested_by, idx_material_orders_status, public.material_order_items, public.material_orders

### Community 95 - "server/session.ts"
Cohesion: 0.08
Nodes (22): Conclusões classificadas e prioridade revisada, Diagnóstico validado de UX, Escopo e confiança, Fase 0 — capacidade e resultados finais, Limites e cobertura, Sistema e limites, @supabase/ssr@^0.12.7, @supabase/ssr (+14 more)

### Community 97 - "Global Constraints"
Cohesion: 0.29
Nodes (6): Global Constraints, Plano de Implementação: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria, Task 3: Server Actions e Interfaces de Pedidos no Portal do Órgão e Fila de Warley, Task 5: Trilha de Auditoria Multidimensional (Filtros Avançados no Serviço e Adapters), Task 6: Reformulação da Página de Relatórios e Tela de Auditoria com Abas e Filtros, Task 7: Consolidação Geral, `db:bundle`, `db:check`, Testes 100% e Build

### Community 99 - "groq.ts"
Cohesion: 0.09
Nodes (31): 1. Diagnóstico da página atual, 2. Hierarquia proposta, 3. Wireframe detalhado, 4. Fluxos de acesso rápido, 7. Plano incremental, 8. Critérios de validação, Decisões para aprovação, Estoque e materiais (+23 more)

### Community 100 - "concorrencia.sh"
Cohesion: 0.60
Nodes (4): PATH, reserve_client(), send_entry(), concorrencia.sh script

### Community 110 - "Fase 1 — Descoberta e Arquitetura (fonte da verdade)"
Cohesion: 0.17
Nodes (11): 10. Riscos, 1. Regras confirmadas (imutáveis sem decisão do usuário), 2. Decisões pendentes (bloqueios reais), 3. Hipóteses técnicas (documentadas), 4. Mapa de arquitetura, 5. Modelo relacional (núcleo, refinado), 6. Matriz de permissões (resumo), 7. Máquinas de estado (+3 more)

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

### Community 118 - "can"
Cohesion: 0.09
Nodes (18): 6. Estratégia de Testes, CouncilRepository, Council, ProfileSummary, assignMembershipSchema, councilFields, createCouncilSchema, MembershipDirectory (+10 more)

### Community 119 - "analysis.ts"
Cohesion: 0.32
Nodes (9): generateReportAnalysis(), analysisSchema, auditSources(), fallbackReportAnalysis(), operationalSources(), parseReportAnalysis(), ReportAnalysis, ReportSource (+1 more)

### Community 121 - "Execução local, deploy e backups"
Cohesion: 0.25
Nodes (7): Aplicar o banco (migrations 0001–0007 + seed + bucket), Backups, Deploy (Vercel + Supabase), Execução local, deploy e backups, Local sem Docker (validação do SQL), Primeiro acesso (cadastro somente por convite, P7), Projeto Supabase e variáveis (estado real)

### Community 122 - "media-actions.ts"
Cohesion: 0.38
Nodes (8): saveAudio(), confirmMeetingAudioAction(), managedMeeting(), prepareMeetingAudioAction(), MAX_MEETING_AUDIO_BYTES, MEETING_AUDIO_EXTENSIONS, meetingOwnsAudioPath(), validMeetingAudio()

### Community 123 - "dashboard/page.tsx"
Cohesion: 0.07
Nodes (43): Global Constraints, Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel" Implementation Plan, Task 1: Refatoração do componente compartilhado `KpiCard`, Task 2: Redesign Executivo do Briefing de IA (`BriefingCard`), Task 3: Reestruturação da Visão Geral em 4 KPIs Mestres e Grid 2 Colunas Balanceadas, Task 4: Refatoração da Barra de Atalhos Rápidos do Meu Painel (`ActionHub`), Task 5: Modal de Agendamento de Reuniões no Meu Painel (`MeetingDialog`), Task 6: Reestruturação do Meu Painel em 4 KPIs e Grid 2 Colunas Balanceadas (+35 more)

### Community 124 - "whatsapp.ts"
Cohesion: 0.48
Nodes (5): formatWhatsapp(), onlyDigits(), parseWhatsapp(), whatsappHref(), WhatsappParse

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

### Community 152 - "movement-form.tsx"
Cohesion: 0.15
Nodes (18): StockEntrySource, EntryFromProcessForm(), isLedgerType(), LedgerType, Line, MovementForm(), MovementFormProps, newLine() (+10 more)

### Community 154 - "ProcessFormalization"
Cohesion: 0.22
Nodes (6): LinkedProcessCardProps, FormalizationStatus, ProcessFormalization, FormalizationFilter, FormalizationRepository, InMemoryFormalizationRepository

### Community 157 - "next"
Cohesion: 0.08
Nodes (10): FixtureReady(), FixtureLayout(), nextConfig, next, metadata, NewCouncilPage(), CouncilPickerProps, RetryButton() (+2 more)

### Community 161 - "atas.ts"
Cohesion: 0.17
Nodes (8): AtaStatus, AtaRow, SupabaseAtaRepository, toAta(), toCommitment(), toPayload(), DbResponse, MAX_CAS_ATTEMPTS

## Knowledge Gaps
- **1 isolated node(s):** `PATH`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1040 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **28 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ok()` connect `Result` to `relatorios/page.tsx`, `container.ts`, `atomic-path.test.ts`, `toFortalezaDate`, `InMemoryAuditRepository`, `db.ts`, `Contract`, `vitest`, `inventory/service.ts`, `identity.ts`, `purchases/service.ts`, `service-support.ts`, `compact-document-row.tsx`, `simple-table.tsx`, `calendario/page.tsx`, `solicitacoes/[id]/page.tsx`, `unwrap`, `Button`, `formalizations/actions.ts`, `react`, `atas.ts`, `processes/service.ts`, `callback-app/app/page.tsx`, `atas/service.ts`, `suppliers/service.ts`, `processes.ts`, `report-download-grid.tsx`, `audit/service.ts`, `identity/service.test.ts`, `inventory.ts`, `notifications/service.ts`, `getServiceClient`, `runAction`, `formatCurrency`, `file-upload.tsx`, `db.ts`, `server/session.ts`, `groq.ts`, `can`, `media-actions.ts`, `dashboard/page.tsx`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **What connects `PATH` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `relatorios/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09388335704125178 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `relatorios/page.tsx`, `atomic-path.test.ts`, `toFortalezaDate`, `InMemoryAuditRepository`, `Contract`, `inventory/service.ts`, `pdf.ts`, `formalization.ts`, `NotificationRepository`, `purchases/service.ts`, `service-support.ts`, `compact-document-row.tsx`, `package.json`, `simple-table.tsx`, `calendario/page.tsx`, `lucide-react`, `movement-form.tsx`, `plan-calendar.ts`, `Button`, `navigation.ts`, `formalizations/actions.ts`, `request-facets.ts`, `react`, `next`, `Result`, `toFortalezaDate`, `processes/service.ts`, `callback-app/app/page.tsx`, `process-view.tsx`, `atas/service.ts`, `extract-request/route.ts`, `report-download-grid.tsx`, `flow-next-step.ts`, `identity/service.test.ts`, `react-dom`, `notifications/service.ts`, `request-template.ts`, `getServiceClient`, `formatCurrency`, `file-upload.tsx`, `contracting-tab.tsx`, `cnpj.ts`, `callback-server.mjs`, `document-types.ts`, `purchases/service.test.ts`, `ActionForm`, `import-pca-crcpi-2027.mjs`, `notification-destination.ts`, `time.ts`, `server/session.ts`, `groq.ts`, `can`, `analysis.ts`, `media-actions.ts`, `dashboard/page.tsx`, `whatsapp.ts`, `atas/extract-pdf/route.ts`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `container.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14919354838709678 - nodes in this community are weakly interconnected._
- **Why does `fail()` connect `Result` to `relatorios/page.tsx`, `container.ts`, `atomic-path.test.ts`, `toFortalezaDate`, `InMemoryAuditRepository`, `db.ts`, `Contract`, `vitest`, `inventory/service.ts`, `identity.ts`, `purchases/service.ts`, `service-support.ts`, `compact-document-row.tsx`, `calendario/page.tsx`, `unwrap`, `Button`, `navigation.ts`, `formalizations/actions.ts`, `react`, `atas.ts`, `processes/service.ts`, `callback-app/app/page.tsx`, `atas/service.ts`, `suppliers/service.ts`, `processes.ts`, `report-download-grid.tsx`, `audit/service.ts`, `identity/service.test.ts`, `inventory.ts`, `notifications/service.ts`, `getServiceClient`, `runAction`, `file-upload.tsx`, `db.ts`, `server/session.ts`, `groq.ts`, `can`, `media-actions.ts`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `atomic-path.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10512820512820513 - nodes in this community are weakly interconnected._