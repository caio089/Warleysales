# Graph Report - Warleysales  (2026-12-01)

## Corpus Check
- 615 files · ~293,703 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 2, .css 2, .example 1)

## Summary
- 3749 nodes · 13045 edges · 161 communities (132 shown, 29 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 463 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2038dc3d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- PurchaseRequest
- InventoryService
- orders/schemas.ts
- detailed.ts
- atas/actions.ts
- vitest
- adapters/purchases.ts
- InMemoryAtaRepository
- inventory/service.ts
- dashboard/page.tsx
- MaterialOrder
- readableCouncilIds
- apply_all.sql
- notifications/service.ts
- Tarefas
- reunioes/page.tsx
- simple-table.tsx
- public.receive_purchase_request
- transfers/schemas.ts
- compact-document-row.tsx
- package.json
- request-facets.ts
- service-support.ts
- meetings.ts
- runAction
- audit-trail-tab.tsx
- extract-request/route.ts
- db.ts
- dependencies
- documentation-tab.tsx
- new-ata-form.tsx
- react
- public.profiles
- lucide-react
- pdf.ts
- public.correct_purchase_request
- react-dom
- Button
- 20261102000006_fk_indexes.sql
- inventory/repository.memory.ts
- FormField
- atas/extract-pdf/route.ts
- file-validation.ts
- groq.ts
- public.record_meeting_evidence
- new-contract-form.tsx
- formalization.ts
- auth-stage.tsx
- apply_all.sql
- audit/service.ts
- formalizations/service.test.ts
- feedback-states.tsx
- Proposta funcional — página inicial Warley Gestão Operacional
- contracts/extract-pdf/route.ts
- file-upload.tsx
- request-template.ts
- log
- formalizations/actions.ts
- appointment-actions.ts
- policy.ts
- analysis.ts
- components.json
- can
- Auditoria de desempenho do Warley
- RetentionRepository
- formatCurrency
- entry-sources.ts
- compilerOptions
- toast-store.ts
- inventory/actions.ts
- compilerOptions
- callback-server.mjs
- process-history.ts
- Design Spec: Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel"
- repositories.ts
- next
- parseInput
- ActionForm
- formalizations/actions.ts
- import-pca-crcpi-2027.mjs
- public.schedule_calendar_follow_up
- cn
- PDFReport
- Global Constraints
- public.receive_purchase_request_for_selected_contract
- scripts
- Especificação de Design: Vínculo Solicitação-Processo e Painel Rápido de Anexagem
- button.tsx
- 2. Requisitos e Casos de Uso
- Arquitetura proposta
- Proposta de experiência simplificada
- pdf/route.ts
- time.ts
- process-view.tsx
- pg_temp.act_as
- bundle-migrations.mjs
- @playwright/test
- cnpj.ts
- transfer.ts
- module-insight.ts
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
- suppliers/service.ts
- Execução local, deploy e backups
- meeting-ai/route.ts
- Button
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
- container.ts
- check-supabase.mjs
- processes.ts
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
6. `vitest` - 114 edges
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
- `Task 5: Trilha de Auditoria Multidimensional (Filtros Avançados no Serviço e Adapters)` --references--> `AuditFilter`  [INFERRED]
  docs/superpowers/plans/2026-11-10-onda2-pedidos-justificativas-auditoria.md → src/modules/audit/schemas.ts
- `Task 2: Redesign Executivo do Briefing de IA (`BriefingCard`)` --references--> `BriefingFacts`  [INFERRED]
  docs/superpowers/plans/2026-11-11-redesign-visao-geral-e-meu-painel.md → src/modules/insights/briefing.ts

## Import Cycles
- None detected.

## Communities (161 total, 29 thin omitted)

### Community 0 - "PurchaseRequest"
Cohesion: 0.18
Nodes (4): changeRequestStatus(), PurchaseRequestRepository, PurchaseRequest, PurchaseRequestService

### Community 1 - "InventoryService"
Cohesion: 0.10
Nodes (40): Contratos de serviço, InMemoryAtaRepository, AtaService, setup(), InMemoryAuditRepository, AuditService, InMemoryContractRepository, ContractService (+32 more)

### Community 2 - "orders/schemas.ts"
Cohesion: 0.06
Nodes (41): Global Constraints, Plano de Implementação: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria, Task 1: Migração SQL e Modelo de Domínio de Pedidos de Materiais (`material_orders`), Task 2: Serviços de Domínio e Repositórios de Pedidos de Materiais, Task 3: Server Actions e Interfaces de Pedidos no Portal do Órgão e Fila de Warley, Task 4: Justificativa Obrigatória para Encerramento Incompleto (< 100%), Task 5: Trilha de Auditoria Multidimensional (Filtros Avançados no Serviço e Adapters), Task 6: Reformulação da Página de Relatórios e Tela de Auditoria com Abas e Filtros (+33 more)

### Community 3 - "detailed.ts"
Cohesion: 0.09
Nodes (34): Arquitetura (estado atual da implementação), Banco: privilégios e schema `private`, Concorrência e atomicidade, Jobs (Vercel Cron), Sessão e autenticação, Visão geral, pdf-lib, GET() (+26 more)

### Community 4 - "atas/actions.ts"
Cohesion: 0.44
Nodes (8): ataStepFormAction(), createAtaFormAction(), linkAtaProcessFormAction(), optionalId(), processReturnPath(), readProcessItems(), setAllocationsFormAction(), toNumber()

### Community 5 - "vitest"
Cohesion: 0.09
Nodes (39): vitest, loadLookupsMock, loadScreenMock, loadScreenMock, loadLookupsMock, loadScreenMock, { loadScreenMock, loadLookupsMock }, activeAta() (+31 more)

### Community 6 - "adapters/purchases.ts"
Cohesion: 0.11
Nodes (13): AtomicDecision, AtomicReceipt, ContractRow, SupabaseContractRepository, toContract(), toPayload(), LinkedRequestNotesRow, SupabasePurchaseRequestRepository (+5 more)

### Community 7 - "InMemoryAtaRepository"
Cohesion: 0.06
Nodes (13): InMemoryDocumentRepository, InMemoryStorage, createProcessWithProgress(), Ctx, PDF, InMemoryMeetingRepository, MeetingDetails, DOCUMENT_TYPE_CODES (+5 more)

### Community 8 - "inventory/service.ts"
Cohesion: 0.09
Nodes (37): validateAllocations(), none, classifyStockLevel(), CRITICAL_RATIO, reconciliationDifference(), StockLevel, stockLevelLabel, applyMovement() (+29 more)

### Community 9 - "dashboard/page.tsx"
Cohesion: 0.06
Nodes (45): Task 3: Reestruturação da Visão Geral em 4 KPIs Mestres e Grid 2 Colunas Balanceadas, DashboardFilters(), DashboardFiltersProps, FOCUS_OPTIONS, hrefFor(), BigStat(), ChartCard(), HomeOverview() (+37 more)

### Community 10 - "MaterialOrder"
Cohesion: 0.16
Nodes (9): FormalizationStatus, ProcessFormalization, FormalizationFilter, FormalizationRepository, InMemoryFormalizationRepository, FormalizationRow, fromRow(), SupabaseFormalizationRepository (+1 more)

### Community 11 - "readableCouncilIds"
Cohesion: 0.12
Nodes (9): 6. Estratégia de Testes, Council, toRow(), authorize(), PermissionAction, readableCouncilIds(), admin, Role (+1 more)

### Community 12 - "apply_all.sql"
Cohesion: 0.04
Nodes (71): contract_ata_items_ata_item_id_idx, contract_ata_items_contract_id_idx, contract_ata_process_insert, contract_ata_process_update, contract_receipt_line_integrity, contract_receipt_lines_contract_idx, contracts_ata_id_idx, idx_ata_allocations_council_id (+63 more)

### Community 13 - "notifications/service.ts"
Cohesion: 0.07
Nodes (29): Lookup, notificationDestination(), NotificationReference, notificationResourceKey(), resolveNotificationDestinations(), ata, contract, ALERT_MILESTONES (+21 more)

### Community 14 - "Tarefas"
Cohesion: 0.06
Nodes (33): Ordem e checkpoints, Regras, Roadmap de implementação, Tarefas, UX-01 — Verificar isolamento E2E existente, UX-02 — Tornar compra/recebimento íntegros, UX-03 — Verificar policy e guards por serviço, UX-04 — Corrigir ajuste e linhas de solicitação (+25 more)

### Community 15 - "reunioes/page.tsx"
Cohesion: 0.11
Nodes (24): AuditPage(), AuditPageProps, Content(), metadata, one(), ACTION_LABELS, AuditTrailFilters, AuditTrailTab() (+16 more)

### Community 16 - "simple-table.tsx"
Cohesion: 0.08
Nodes (50): MaterialOrderDialog(), MaterialOrdersSection(), DICTS, MeetingsOverview(), PanelShell(), ProcessesOverview(), RequestsOverview(), Row() (+42 more)

### Community 17 - "public.receive_purchase_request"
Cohesion: 0.06
Nodes (34): public.append_commitment_event(), public.save_ata(), public.save_contract(), trg_ata_commitments_immutable, trg_ata_extensions_immutable, trg_contract_amendments_immutable, public.append_commitment_event(), trg_ata_commitments_no_truncate (+26 more)

### Community 18 - "transfers/schemas.ts"
Cohesion: 0.20
Nodes (8): InMemoryTransferRepository, TransferRepository, advanceTransferSchema, requestTransferSchema, Transfer, TransferItem, setup(), TransferService

### Community 19 - "compact-document-row.tsx"
Cohesion: 0.13
Nodes (34): Task 2: Interface de Artefatos Adicionais no Drawer e na Página do Processo, Task 6: Painel Lateral (*Sheet*) de Anexagem Rápida em `/processos`, 4.3. Componente `ProcessAttachmentSheet` em `/processos`, ArchiveDocumentButton(), CompactDocumentFile, CompactDocumentRow(), handleDownload(), handleFileSelected() (+26 more)

### Community 20 - "package.json"
Cohesion: 0.12
Nodes (22): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.4.6, tailwindcss@^4, @tailwindcss/turbopack@^4, @types/node@^22.20.5, @types/react@^19 (+14 more)

### Community 21 - "request-facets.ts"
Cohesion: 0.06
Nodes (41): MonthDialog(), MonthDialogProps, citedInstruments(), expiryFromText(), guardNatureza(), identifyPlanDate(), joinedNotes(), MONTH_NAME (+33 more)

### Community 22 - "service-support.ts"
Cohesion: 0.10
Nodes (26): ATA_INITIAL_YEARS, ATA_LEGAL_BASIS, ATA_MAX_EXTENSIONS, AtaExtension, AtaValidityStatus, ExtensionRequest, original, addAmendment() (+18 more)

### Community 23 - "meetings.ts"
Cohesion: 0.24
Nodes (5): MeetingStatus, MeetingRow, SupabaseMeetingRepository, toMeeting(), toPayload()

### Community 24 - "runAction"
Cohesion: 0.09
Nodes (52): zod, addAmendmentFormAction(), closeContractFormAction(), createContractFormAction(), linkContractProcessFormAction(), optionalNumber(), optionalText(), processReturnPath() (+44 more)

### Community 25 - "audit-trail-tab.tsx"
Cohesion: 0.09
Nodes (10): SupabaseMembershipRepository, SupabaseNotificationRepository, toNotification(), SupabaseMaterialOrderRepository, SupabaseRetentionRepository, isUniqueViolation(), toDateOrNull(), toIso() (+2 more)

### Community 26 - "extract-request/route.ts"
Cohesion: 0.16
Nodes (15): mammoth, xlsx, POST(), detectRequestDocument(), extractRequestDocumentText(), extractSpreadsheetText(), extractWordText(), RequestDocumentKind (+7 more)

### Community 27 - "db.ts"
Cohesion: 0.11
Nodes (16): BalanceRow, MaterialRow, SupabaseInventoryRepository, toMovement(), OrderItemRow, OrderRow, toOrder(), SupabaseTransferRepository (+8 more)

### Community 28 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @base-ui/react@^1.9.0, gsap@^3.15.0, @gsap/react@^2.1.2, lucide-react@^1.66.0, mammoth@^1.13.0, next@16.4.6, pdf-lib@^1.17.1 (+11 more)

### Community 29 - "documentation-tab.tsx"
Cohesion: 0.11
Nodes (20): PriceResearchSummary(), DocumentationTabProps, isActiveDoc(), isArchivedDoc(), MANDATORY_DOCUMENT_CODES, MANDATORY_DOCUMENTS, BASE_PROPS, needsAta() (+12 more)

### Community 30 - "new-ata-form.tsx"
Cohesion: 0.18
Nodes (11): AtaMaterialLine, AtaMaterialsValues(), buildDrafts(), parseMoney(), matchPdfItems(), NewAtaForm(), Option, ProcessOption (+3 more)

### Community 31 - "react"
Cohesion: 0.09
Nodes (81): react, AdministrationPage(), Content(), LINKS, metadata, ACTION_LABEL, Content(), metadata (+73 more)

### Community 32 - "public.profiles"
Cohesion: 0.12
Nodes (32): public.administrative_processes, public.ata_allocations, public.ata_commitments, public.ata_extensions, public.ata_items, public.attachments, public.contract_amendments, public.contracts (+24 more)

### Community 33 - "lucide-react"
Cohesion: 0.15
Nodes (17): 5. Componentes existentes a reutilizar e mudanças propostas, 6. Valores, estados e mensagens: salvaguardas, Reutilização em painéis por perfil, lucide-react, CouncilWorkspace(), CouncilWorkspaceProps, ActionHub(), ActionItem (+9 more)

### Community 34 - "pdf.ts"
Cohesion: 0.18
Nodes (21): ACTION_LABELS, auditDetails(), auditReportPdf(), ChartColor, ChartDatum, COLORS, createBase(), dateTime() (+13 more)

### Community 35 - "public.correct_purchase_request"
Cohesion: 0.11
Nodes (16): trg_audit_logs_immutable, idx_administrative_processes_created_by, idx_audit_logs_actor_id, public.correct_purchase_request(), public.set_document_exception(), public.set_process_estimated_value(), public.set_process_validity_start_date(), public.set_process_contracting_mode() (+8 more)

### Community 36 - "react-dom"
Cohesion: 0.20
Nodes (8): react-dom, baseAtas, baseContracts, baseDeliveries, baseStock, CompactDocumentRowProps, PENDING_ROW_PROPS, VALID_ROW_PROPS

### Community 37 - "Button"
Cohesion: 0.12
Nodes (22): ComponentShowcase(), fixtureOrder, props, rows, NavigationFixture(), MeetingDialog(), MeetingDialogProps, Sheet() (+14 more)

### Community 38 - "20261102000006_fk_indexes.sql"
Cohesion: 0.04
Nodes (46): public.apply_stock_mutation(), public.save_purchase_request(), public.save_transfer(), trg_stock_movements_immutable, idx_attachments_council_id, idx_attachments_type_code, idx_attachments_uploaded_by, idx_councils_responsible_user_id (+38 more)

### Community 39 - "inventory/repository.memory.ts"
Cohesion: 0.12
Nodes (16): MovementType, StockBalance, InventoryRepository, keyOf(), StockKey, StockMutation, StockRow, StockState (+8 more)

### Community 40 - "FormField"
Cohesion: 0.16
Nodes (17): AmendmentForm(), buildInitialDrafts(), PriceResearchForm(), CorrectionForm(), Item, FieldShell(), LoginForm(), LoginPage() (+9 more)

### Community 41 - "atas/extract-pdf/route.ts"
Cohesion: 0.11
Nodes (19): ai@^7.0.159, @ai-sdk/groq@^4.0.74, unpdf@^1.6.2, ai, @ai-sdk/groq, unpdf, POST(), POST() (+11 more)

### Community 42 - "file-validation.ts"
Cohesion: 0.29
Nodes (7): sanitizeFileName(), SIGNATURES, startsWith(), pdf, ValidatedFile, validateUpload(), extensionOf()

### Community 43 - "groq.ts"
Cohesion: 0.19
Nodes (18): BriefingCard(), BriefingFallback(), BRIEFING_SYSTEM_PROMPT, BriefingFacts, briefingSchema, briefingUsesOnlyKnownNumbers(), coerceBriefing(), extractJsonObjects() (+10 more)

### Community 44 - "public.record_meeting_evidence"
Cohesion: 0.14
Nodes (16): public.save_meeting(), idx_meeting_action_items_meeting_id, idx_meeting_action_items_responsible_id, idx_meetings_created_by, idx_meetings_minutes_registered_by, keep_meeting_task_completion, private.keep_meeting_task_completion(), public.meeting_attendance (+8 more)

### Community 45 - "new-contract-form.tsx"
Cohesion: 0.19
Nodes (16): AtaValidityField(), applyStart(), onBrChange(), firstDayOfMonth(), QuickDateButton(), validStartDateFromInput(), ContractAtaOption, NewContractForm() (+8 more)

### Community 46 - "formalization.ts"
Cohesion: 0.18
Nodes (12): contractedItemSchema, formalizationStatuses, formalizationStatusSchema, HomologateFormalizationInput, homologateFormalizationSchema, InstrumentType, instrumentTypes, instrumentTypeSchema (+4 more)

### Community 47 - "auth-stage.tsx"
Cohesion: 0.18
Nodes (9): AuthLayout(), metadata, PasswordPage(), PasswordForm(), NotFound(), AuthStage(), PILLARS, BrandMark() (+1 more)

### Community 48 - "apply_all.sql"
Cohesion: 0.06
Nodes (87): administrative_processes_responsible_id_idx, administrative_processes_responsible_membership, calendar_appointments_scope_date_idx, check_staff_membership, council_memberships_one_director, idx_administrative_processes_created_by, idx_attachments_council_id, idx_attachments_type_code (+79 more)

### Community 49 - "audit/service.ts"
Cohesion: 0.18
Nodes (11): AuditTrailTabProps, AuditRepository, parseDateRange(), AuditEntry, AuditFilter, AuditResult, NewAuditEntry, AuditRow (+3 more)

### Community 50 - "formalizations/service.test.ts"
Cohesion: 0.15
Nodes (18): StockEntrySource, EntryFromProcessForm(), isLedgerType(), LedgerType, Line, MovementForm(), MovementFormProps, newLine() (+10 more)

### Community 51 - "feedback-states.tsx"
Cohesion: 0.20
Nodes (11): AuthenticatedShell(), AppLayout(), Loading(), GlobalError(), filterNavigation(), isRequestOnly(), DataSourceUnavailableState(), ErrorState() (+3 more)

### Community 52 - "Proposta funcional — página inicial Warley Gestão Operacional"
Cohesion: 0.13
Nodes (14): 1. Diagnóstico da página atual, 2. Hierarquia proposta, 3. Wireframe detalhado, 4. Fluxos de acesso rápido, 7. Plano incremental, 8. Critérios de validação, Decisões para aprovação, Estoque e materiais (+6 more)

### Community 53 - "contracts/extract-pdf/route.ts"
Cohesion: 0.09
Nodes (42): columns, Kind, kinds, processRows, RouteFixture(), rows, titles, ProcessesTable() (+34 more)

### Community 54 - "file-upload.tsx"
Cohesion: 0.23
Nodes (11): ALLOWED_EXTENSIONS_LABEL, ALLOWED_FILE_TYPES, MAX_UPLOAD_BYTES, validateFileMeta(), FileUpload(), handleFile(), handleFiles(), onDrop() (+3 more)

### Community 55 - "request-template.ts"
Cohesion: 0.16
Nodes (19): GET(), buildRequestExcelTemplate(), buildRequestWordTemplate(), escapeXml(), htmlTablesToMatrices(), ITEM_ALIASES, matchAlias(), normalizeHeader() (+11 more)

### Community 56 - "log"
Cohesion: 0.10
Nodes (19): GET, GET, GET, provisionCouncilAccess(), schema, { createUser }, ActionContext, isCronAuthorized() (+11 more)

### Community 57 - "formalizations/actions.ts"
Cohesion: 0.21
Nodes (15): Task 4: Card de Formalização no Processo e Cálculo de Economia em Tempo Real, CurrencyFixture(), handleQuickHomologate(), assertInstrumentsLinked(), homologateFormalizationAction(), parseMoney(), rejectFormalizationAction(), submitFormalizationFormAction() (+7 more)

### Community 58 - "appointment-actions.ts"
Cohesion: 0.09
Nodes (25): Conclusões classificadas e prioridade revisada, Diagnóstico validado de UX, Escopo e confiança, Fase 0 — capacidade e resultados finais, Limites e cobertura, Sistema e limites, Escopo e leitura das evidências, Fluxos atuais e ideais (+17 more)

### Community 59 - "policy.ts"
Cohesion: 0.24
Nodes (9): SessionState, ProfileRow, CouncilRole, ANY_MEMBER, MANAGER, MANAGER_OPERATOR, Membership, ROLES_BY_ACTION (+1 more)

### Community 60 - "analysis.ts"
Cohesion: 0.28
Nodes (10): generateReportAnalysis(), analysisSchema, auditSources(), fallbackReportAnalysis(), operationalSources(), parseReportAnalysis(), ReportAnalysis, ReportSource (+2 more)

### Community 61 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 62 - "can"
Cohesion: 0.05
Nodes (36): formatWhatsapp(), onlyDigits(), parseWhatsapp(), WhatsappParse, MembershipRepository, InMemoryMembershipRepository, MembershipRecord, ProfileSummary (+28 more)

### Community 63 - "Auditoria de desempenho do Warley"
Cohesion: 0.18
Nodes (10): Arquitetura e caminho dos dados, Auditoria de desempenho do Warley, Diagnóstico executivo, Frontend, API e banco, Gargalos priorizados, IA, Implementação posterior à auditoria, Matriz de regressão (+2 more)

### Community 64 - "RetentionRepository"
Cohesion: 0.17
Nodes (6): InMemoryRetentionRepository, RetentionRepository, CleanupRun, RetentionAuthorization, RetentionHold, HoldRow

### Community 65 - "formatCurrency"
Cohesion: 0.10
Nodes (30): AtaBalancePanel(), buildAtaBalanceRows(), AtaPage(), Content(), metadata, Content(), ContractPage(), metadata (+22 more)

### Community 66 - "entry-sources.ts"
Cohesion: 0.13
Nodes (26): buildStockEntrySources(), RECEIVABLE, StockEntryItem, LinkedProcessCardProps, AtaView, ProcessView, assertContractAllowsReceive(), assertReceiveLinesWithinContract() (+18 more)

### Community 67 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 68 - "toast-store.ts"
Cohesion: 0.15
Nodes (16): geistMono, jakarta, metadata, RootLayout(), dismissToast(), emit(), EMPTY, listeners (+8 more)

### Community 69 - "inventory/actions.ts"
Cohesion: 0.57
Nodes (6): createMaterialFormAction(), done(), readMovementLines(), registerMovementFormAction(), setMinimumFormAction(), toNumber()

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

### Community 74 - "repositories.ts"
Cohesion: 0.13
Nodes (8): @supabase/supabase-js, CouncilRow, MembershipRow, SupabaseCouncilRepository, toCouncil(), SupabaseStorage, SupabaseSupplierRepository, createSupabaseRepositories()

### Community 75 - "next"
Cohesion: 0.07
Nodes (21): FixtureReady(), FixtureLayout(), nextConfig, next, metadata, NewCouncilPage(), CouncilPickerProps, kinds (+13 more)

### Community 76 - "parseInput"
Cohesion: 0.08
Nodes (13): 3.3. Repositório e Camada de Domínio, Attachment, MeetingRepository, Meeting, MeetingService, refreshCompletion(), parseProcessNumber(), AdministrativeProcess (+5 more)

### Community 77 - "ActionForm"
Cohesion: 0.09
Nodes (45): Option, RetentionForms(), MembershipForms(), Option, ProvisionCouncilForm(), StaffCategoryForm(), MarkReadForm(), EditCouncilForm() (+37 more)

### Community 78 - "formalizations/actions.ts"
Cohesion: 0.22
Nodes (15): on_auth_user_created, private.has_council_access(), private.has_council_role(), private.is_central_admin(), public.audit_logs, public.council_memberships, public.councils, public.handle_new_user() (+7 more)

### Community 79 - "import-pca-crcpi-2027.mjs"
Cohesion: 0.11
Nodes (26): assertOk(), buildNote(), cleanText(), contractingForm(), groupLabel(), loadEnv(), main(), moneyBr() (+18 more)

### Community 80 - "public.schedule_calendar_follow_up"
Cohesion: 0.31
Nodes (4): calendar_appointments_root_idx, calendar_appointments_source_idx, calendar_appointments_source_root_unique, public.schedule_calendar_follow_up()

### Community 81 - "cn"
Cohesion: 0.25
Nodes (6): class-variance-authority@^0.7.1, cn@^0.5.2, class-variance-authority, cn, Badge(), badgeVariants

### Community 83 - "Global Constraints"
Cohesion: 0.22
Nodes (8): Global Constraints, Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel" Implementation Plan, Task 1: Refatoração do componente compartilhado `KpiCard`, Task 2: Redesign Executivo do Briefing de IA (`BriefingCard`), Task 4: Refatoração da Barra de Atalhos Rápidos do Meu Painel (`ActionHub`), Task 5: Modal de Agendamento de Reuniões no Meu Painel (`MeetingDialog`), Task 6: Reestruturação do Meu Painel em 4 KPIs e Grid 2 Colunas Balanceadas, Task 7: Verificação Integrada de Qualidade (Testes, Typecheck e Build)

### Community 85 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, db:bundle, db:check, db:seed-demo, dev, e2e, lint (+3 more)

### Community 86 - "Especificação de Design: Vínculo Solicitação-Processo e Painel Rápido de Anexagem"
Cohesion: 0.12
Nodes (15): 1. Visão Geral e Contexto, 2. Requisitos e Casos de Uso, 3.1. Banco de Dados (PostgreSQL / Supabase), 3.2. Sequenciamento de Processos (`nextProcessNumber`), 3. Arquitetura e Modelo de Dados, 4.1. Formulário em `/solicitacoes/nova`, 4.2. Card em `/solicitacoes/[id]`, 4. Design de Interface (UI/UX) (+7 more)

### Community 87 - "button.tsx"
Cohesion: 0.12
Nodes (23): CalendarOrgFilter(), CalendarOrgFilterProps, hrefFor(), CalendarReportPanel(), CalendarReportPanelProps, weekdays, CalendarioPage(), Content() (+15 more)

### Community 88 - "2. Requisitos e Casos de Uso"
Cohesion: 0.14
Nodes (13): 1. Visão Geral e Objetivos, 2. Requisitos e Casos de Uso, 3.1. Migração PostgreSQL / Supabase, 3. Modelo de Dados e Arquitetura, 4. Segurança, Permissões e Auditoria, 5. Estratégia de Testes, Especificação de Design: Onda 1 — Estoque Bloqueado, Formalização, Economia e Usabilidade, UC-01: Registro do Valor Estimado e Bloqueio de Estoque (+5 more)

### Community 89 - "Arquitetura proposta"
Cohesion: 0.13
Nodes (14): Arquitetura proposta, Ações e integridade, Consultas, atualização e performance, Estados explícitos, Estrutura lógica existente a preservar, Formulários e acessibilidade, Indicadores e domínios, Integrações e segurança operacional (+6 more)

### Community 90 - "Proposta de experiência simplificada"
Cohesion: 0.14
Nodes (13): Decisões pendentes e salvaguardas, Diagnóstico, Exemplos de tela, Fluxos atuais versus proposta, Início proposto, Menu proposto, Nomes recomendados, Objetivo e limites (+5 more)

### Community 91 - "pdf/route.ts"
Cohesion: 0.40
Nodes (8): branding(), download(), GET(), calculateSavings(), demoCouncilIds(), hasOperationalData(), savingsForExport(), OperationalSummary

### Community 92 - "time.ts"
Cohesion: 0.13
Nodes (28): AgendaBoard(), dateLabel(), FormState, hours, monthLabel(), MonthPlan, Option, Person (+20 more)

### Community 93 - "process-view.tsx"
Cohesion: 0.12
Nodes (24): ProcessActionsProps, PROCESS_TAB_IDS, processTabFromSearch(), ProcessTabId, ProcessView(), handleTabKeyDown(), selectTab(), ProcessViewProps (+16 more)

### Community 94 - "pg_temp.act_as"
Cohesion: 0.12
Nodes (15): idx_material_order_items_material, idx_material_order_items_order, idx_material_orders_council, idx_material_orders_created_at, idx_material_orders_requested_by, idx_material_orders_status, public.material_order_items, public.material_orders (+7 more)

### Community 95 - "bundle-migrations.mjs"
Cohesion: 0.33
Nodes (4): files, migrationsDir, outFile, root

### Community 96 - "@playwright/test"
Cohesion: 0.13
Nodes (10): evidence, routes, sanitizeText(), sanitizeUrl(), destinations, @playwright/test@^1.65.1, envFiles, envNames (+2 more)

### Community 97 - "cnpj.ts"
Cohesion: 0.38
Nodes (7): checkDigit(), formatCnpj(), isValidCnpj(), onlyDigits(), createSupplierSchema, supplierFields, updateSupplierSchema

### Community 98 - "transfer.ts"
Cohesion: 0.09
Nodes (30): Props, changeMeetingStatus(), MEETING_TRANSITIONS, changeProcessStatus(), PROCESS_TRANSITIONS, PurchaseRequest, PurchaseRequestEvent, RequestStatus (+22 more)

### Community 99 - "module-insight.ts"
Cohesion: 0.50
Nodes (3): generateModuleInsight(), ModuleFact, ModuleInsightResult

### Community 100 - "concorrencia.sh"
Cohesion: 0.60
Nodes (4): PATH, reserve_client(), send_entry(), concorrencia.sh script

### Community 110 - "Fase 1 — Descoberta e Arquitetura (fonte da verdade)"
Cohesion: 0.17
Nodes (11): 10. Riscos, 1. Regras confirmadas (imutáveis sem decisão do usuário), 2. Decisões pendentes (bloqueios reais), 3. Hipóteses técnicas (documentadas), 4. Mapa de arquitetura, 5. Modelo relacional (núcleo, refinado), 6. Matriz de permissões (resumo), 7. Máquinas de estado (+3 more)

### Community 111 - "Global Constraints"
Cohesion: 0.22
Nodes (8): Global Constraints, Plano de Implementação: Onda 1 — Estoque Bloqueado, Formalização, Economia e Usabilidade, Task 1: Migração SQL e Entidades de Domínio (Formalizações e Estoque Bloqueado), Task 2: Provisionamento Automático de Estoque Bloqueado pela Solicitação, Task 5: Fila de Veredito de Warley no Dashboard e Destaque de Economia no Portal do Gestor, Task 6: Segmentação de Estoque (Bloqueado, Pronto para Uso, Utilizado, % Liberado), Task 7: Ajustes Imediatos de Usabilidade (Botão Voltar, Visibilidade de Nova Solicitação e Termo Órgão), Task 8: Consolidação, Validação Geral e Empacotamento de Migrações

### Community 112 - "atas/service.ts"
Cohesion: 0.12
Nodes (10): AtaBalance, CommitmentEvent, CommitmentEventType, CommitRequest, computeAtaBalance(), validateCommitment(), ataValidityStatus(), currentEndDate() (+2 more)

### Community 113 - "retention-forms.tsx"
Cohesion: 0.14
Nodes (18): OrderQueue(), handleApprove(), handleConfirmReject(), OrderQueueProps, PendingOrderItem, MaterialOrderForm(), handleSubmit(), resetForm() (+10 more)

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

### Community 118 - "dashboard-query.ts"
Cohesion: 0.40
Nodes (5): DASHBOARD_FOCUS, first(), focusSchema, parseDashboardQuery(), uuid

### Community 119 - "suppliers/service.ts"
Cohesion: 0.20
Nodes (3): InMemorySupplierRepository, SupplierRepository, Supplier

### Community 121 - "Execução local, deploy e backups"
Cohesion: 0.25
Nodes (7): Aplicar o banco (migrations 0001–0007 + seed + bucket), Backups, Deploy (Vercel + Supabase), Execução local, deploy e backups, Local sem Docker (validação do SQL), Primeiro acesso (cadastro somente por convite, P7), Projeto Supabase e variáveis (estado real)

### Community 122 - "meeting-ai/route.ts"
Cohesion: 0.12
Nodes (22): draftSchema, GET(), maxDuration, AUDIO_TYPES, MeetingMediaPanel(), openSavedAudio(), saveAudio(), MeetingOption (+14 more)

### Community 124 - "Button"
Cohesion: 0.11
Nodes (27): @base-ui/react, AtaBalanceRow, auctionLabel(), FormalizationCard(), FormalizationCardProps, FormalizationSupplier, formatAuctionDate(), INSTRUMENT_LABELS (+19 more)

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

### Community 150 - "container.ts"
Cohesion: 0.07
Nodes (39): Task 3: Serviço de Formalização e Veredito de Warley (`FormalizationService`), Task 2: Geração Automática do Próximo Número de Processo (`nextSequence`), 3.2. Serviços e Ações, CouncilAllocation, AtaRepository, ataIdSchema, AtaItem, createAtaSchema (+31 more)

### Community 151 - "check-supabase.mjs"
Cohesion: 0.22
Nodes (7): admin, anon, bucket, env, opts, results, TABLES

### Community 153 - "processes.ts"
Cohesion: 0.08
Nodes (34): attachmentIdSchema, PreparedUpload, prepareUploadSchema, uploadDocumentSchema, CLEANUP_WAIT_DAYS, CleanupDecision, CleanupInput, evaluateCleanupEligibility() (+26 more)

### Community 161 - "atas.ts"
Cohesion: 0.17
Nodes (9): AtaStatus, AtaRow, CommitmentRow, SupabaseAtaRepository, toAta(), toCommitment(), toPayload(), DbResponse (+1 more)

### Community 180 - "processes.ts"
Cohesion: 0.17
Nodes (8): AttachmentForProgress, snapshotToJson(), SupabaseDocumentRepository, SupabaseProcessRepository, toAttachment(), toProcess(), toProcessChanges(), toIsoOrNull()

### Community 181 - "loadProcessDocumentsAction"
Cohesion: 0.29
Nodes (6): Global Constraints, Plano de Implementação: Onda 3 — Documentos Adicionais nos Processos, Centralização da Navegação e UI de Reuniões, Task 1: Migração SQL e Modelo de Domínio para Artefatos Adicionais (`OUTRO`), Task 3: Centralização do Módulo Acompanhamento na Navegação Lateral, Task 4: Modernização de UI/UX do Módulo de Reuniões, Task 5: Consolidação Geral, `db:bundle`, `db:check`, Testes 100% e Build

### Community 197 - "identity/actions.ts"
Cohesion: 0.14
Nodes (13): credentialsSchema, emailSchema, homeForCurrentUser(), newPasswordSchema, requestPasswordRecoveryAction(), signInAction(), signOutAction(), updatePasswordAction() (+5 more)

## Knowledge Gaps
- **1 isolated node(s):** `PATH`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1008 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **29 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ok()` connect `inventory/service.ts` to `PurchaseRequest`, `InventoryService`, `orders/schemas.ts`, `detailed.ts`, `vitest`, `adapters/purchases.ts`, `InMemoryAtaRepository`, `dashboard/page.tsx`, `readableCouncilIds`, `notifications/service.ts`, `reunioes/page.tsx`, `simple-table.tsx`, `transfers/schemas.ts`, `compact-document-row.tsx`, `service-support.ts`, `container.ts`, `runAction`, `db.ts`, `react`, `atas.ts`, `inventory/repository.memory.ts`, `file-validation.ts`, `groq.ts`, `audit/service.ts`, `processes.ts`, `log`, `formalizations/actions.ts`, `appointment-actions.ts`, `policy.ts`, `can`, `formatCurrency`, `entry-sources.ts`, `identity/actions.ts`, `repositories.ts`, `next`, `parseInput`, `button.tsx`, `transfer.ts`, `module-insight.ts`, `atas/service.ts`, `suppliers/service.ts`, `meeting-ai/route.ts`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **What connects `PATH` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `InventoryService` be split into smaller, more focused modules?**
  _Cohesion score 0.09933435739887353 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `InventoryService`, `orders/schemas.ts`, `detailed.ts`, `InMemoryAtaRepository`, `inventory/service.ts`, `dashboard/page.tsx`, `readableCouncilIds`, `notifications/service.ts`, `reunioes/page.tsx`, `simple-table.tsx`, `compact-document-row.tsx`, `package.json`, `request-facets.ts`, `service-support.ts`, `processes.ts`, `extract-request/route.ts`, `documentation-tab.tsx`, `new-ata-form.tsx`, `lucide-react`, `pdf.ts`, `react-dom`, `Button`, `atas/extract-pdf/route.ts`, `file-validation.ts`, `groq.ts`, `new-contract-form.tsx`, `formalization.ts`, `formalizations/service.test.ts`, `contracts/extract-pdf/route.ts`, `request-template.ts`, `log`, `formalizations/actions.ts`, `appointment-actions.ts`, `analysis.ts`, `can`, `formatCurrency`, `entry-sources.ts`, `callback-server.mjs`, `process-history.ts`, `next`, `import-pca-crcpi-2027.mjs`, `pdf/route.ts`, `time.ts`, `process-view.tsx`, `cnpj.ts`, `transfer.ts`, `module-insight.ts`, `atas/service.ts`, `retention-forms.tsx`, `meeting-ai/route.ts`, `Button`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `orders/schemas.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05970149253731343 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `detailed.ts`, `atas/actions.ts`, `dashboard/page.tsx`, `reunioes/page.tsx`, `simple-table.tsx`, `compact-document-row.tsx`, `package.json`, `runAction`, `dependencies`, `documentation-tab.tsx`, `react`, `lucide-react`, `Button`, `FormField`, `groq.ts`, `auth-stage.tsx`, `formalizations/service.test.ts`, `feedback-states.tsx`, `contracts/extract-pdf/route.ts`, `log`, `formalizations/actions.ts`, `appointment-actions.ts`, `can`, `formatCurrency`, `toast-store.ts`, `identity/actions.ts`, `inventory/actions.ts`, `callback-server.mjs`, `ActionForm`, `button.tsx`, `time.ts`, `process-view.tsx`, `retention-forms.tsx`, `meeting-ai/route.ts`, `Button`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Should `detailed.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09468599033816426 - nodes in this community are weakly interconnected._