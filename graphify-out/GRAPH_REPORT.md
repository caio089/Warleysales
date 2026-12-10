# Graph Report - Warleysales  (2026-12-10)

## Corpus Check
- 587 files · ~293,859 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .css 2, .example 1)

## Summary
- 3730 nodes · 13165 edges · 156 communities (124 shown, 32 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 464 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- runAction
- Global Constraints
- lucide-react
- Button
- process-attachment-sheet.tsx
- simple-table.tsx
- result.ts
- InMemoryContractRepository
- processes/actions.ts
- pdf.ts
- ProcessFormalization
- public.purchase_requests
- apply_all.sql
- processes.ts
- Tarefas
- purchases/service.ts
- fail
- ProcessService
- vitest
- documentation-tab.tsx
- package.json
- purchases/service.test.ts
- solicitacoes/[id]/page.tsx
- inventory.ts
- identity/service.ts
- unwrap
- public.profiles
- transfers.ts
- home-overview.tsx
- public.purchase_requests
- Proposta funcional — página inicial Warley Gestão Operacional
- atas/service.ts
- public.profiles
- detailed-pdf.ts
- detailed/route.ts
- direct-upload.test.ts
- identity/actions.ts
- request-template.ts
- 20261102000006_fk_indexes.sql
- identity.ts
- meetings/service.ts
- inventory/service.ts
- sidebar-nav.tsx
- app-shell.tsx
- analysis.ts
- groq.ts
- auth-stage.tsx
- contracting-mode.ts
- Input
- relatorios/page.tsx
- detailed.ts
- check-supabase.mjs
- ref_node_fs
- notifications/service.ts
- getSession
- suppliers/schemas.ts
- log
- media-actions.ts
- createSessionClient
- contracts.ts
- MembershipRepository
- components.json
- new-ata-form.tsx
- price-research-form.tsx
- RetentionRepository
- db.ts
- InMemoryMaterialOrderRepository
- compilerOptions
- toast-store.ts
- atas.ts
- compilerOptions
- callback-server.mjs
- file-upload.tsx
- Design Spec: Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel"
- Global Constraints
- deadlinePriority
- process-view.tsx
- ActionForm
- 20261102000001_identity.sql
- import-pca-crcpi-2027.mjs
- contracts/service.ts
- whatsapp.ts
- PDFReport
- MembershipService
- Global Constraints
- scripts
- Especificação de Design: Vínculo Solicitação-Processo e Painel Rápido de Anexagem
- public.record_meeting_evidence
- 2. Requisitos e Casos de Uso
- Arquitetura proposta
- Proposta de experiência simplificada
- time.ts
- orders/schemas.ts
- contracting-tab.tsx
- Fluxos atuais e ideais
- ErrorState
- 3. Subsistema 2: Justificativas para Conclusão Incompleta (< 100%)
- process-history.ts
- InventoryService
- concorrencia.sh
- bundle-migrations.sh script
- vercel.json
- Fase 1 — Descoberta e Arquitetura (fonte da verdade)
- Global Constraints
- Documento de Design Técnico: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria
- Documento de Design Técnico: Redesign Visual e Arquitetura em Abas da Página de Processos
- Global Constraints
- Plano de testes e validação UX
- material-order-dialog.tsx
- Execução local, deploy e backups
- Validação realmente executada
- atas-de-reuniao-operacao.md
- Checklist de execução
- Execução dos blocos 1 e 2
- next
- Pendências e limitações conhecidas
- repositories.ts
- Relatório de alterações recentes
- Plano de testes
- Graphify neste repositório
- E2E
- Warleysales — Prontidão para produção
- Avisos de vencimento por e-mail
- README.md
- Documento de Design Técnico: Onda 3 — Documentos Adicionais nos Processos, Centralização da Navegação e UI de Reuniões
- AGENTS.md
- Relatórios em PDF
- 12-orgaos-e-empresas.md
- 02-permissoes.md
- 09-reunioes-audio.md
- 10-cadastro-contrato-pdf.md
- ok
- AuditEntry
- selectAll
- 20261110000003_material_orders.sql
- movement-form.tsx
- container.ts

## God Nodes (most connected - your core abstractions)
1. `ok()` - 300 edges
2. `fail()` - 234 edges
3. `Result` - 206 edges
4. `Actor` - 135 edges
5. `next` - 124 edges
6. `vitest` - 121 edges
7. `react` - 98 edges
8. `runAction()` - 86 edges
9. `can()` - 82 edges
10. `unwrap()` - 80 edges

## Surprising Connections (you probably didn't know these)
- `Task 4: Ajustar Alinhamento do Formulário em `FormalizationCard` e Criar Aba 2 (`ContractingTab`)` --references--> `FormalizationCard()`  [INFERRED]
  docs/superpowers/plans/2026-11-11-process-page-redesign.md → src/app/(app)/processos/[id]/formalization-card.tsx
- `Task 5: Trilha de Auditoria Multidimensional (Filtros Avançados no Serviço e Adapters)` --references--> `AuditFilter`  [INFERRED]
  docs/superpowers/plans/2026-11-10-onda2-pedidos-justificativas-auditoria.md → src/modules/audit/schemas.ts
- `Escopo e confiança` --references--> `assertInstrumentsLinked()`  [INFERRED]
  docs/ux-improvement-plan/01-diagnostico-validado.md → src/modules/formalizations/actions.ts
- `UX-16 — Baseline de testes e tipagem` --references--> `assertInstrumentsLinked()`  [INFERRED]
  docs/ux-improvement-plan/04-roadmap-implementacao.md → src/modules/formalizations/actions.ts
- `Task 2: Redesign Executivo do Briefing de IA (`BriefingCard`)` --references--> `BriefingFacts`  [INFERRED]
  docs/superpowers/plans/2026-11-11-redesign-visao-geral-e-meu-painel.md → src/modules/insights/briefing.ts

## Import Cycles
- None detected.

## Communities (156 total, 32 thin omitted)

### Community 0 - "runAction"
Cohesion: 0.07
Nodes (52): zod, GET, draftSchema, GET(), maxDuration, Option, ProvisionCouncilForm(), MarkReadForm() (+44 more)

### Community 1 - "Global Constraints"
Cohesion: 0.18
Nodes (8): Global Constraints, Plano de Implementação: Vínculo Solicitação-Processo e Painel Rápido de Anexagem, Task 1: Migração SQL e Suporte a `process_id` nos Repositórios, Task 2: Geração Automática do Próximo Número de Processo (`nextSequence`), Task 3: Orquestração na Criação de Solicitação (`createProcess`), Task 4: Formulário de Nova Solicitação e Server Action, Task 5: Card de Destaque do Processo Vinculado em `/solicitacoes/[id]`, Task 7: Verificação Geral e Execução da Migração no Supabase

### Community 2 - "lucide-react"
Cohesion: 0.10
Nodes (36): 5. Componentes existentes a reutilizar e mudanças propostas, 6. Valores, estados e mensagens: salvaguardas, Task 3: Reestruturação da Visão Geral em 4 KPIs Mestres e Grid 2 Colunas Balanceadas, Task 4: Refatoração da Barra de Atalhos Rápidos do Meu Painel (`ActionHub`), Reutilização em painéis por perfil, lucide-react, ApprovalQueue(), PendingApprovalItem (+28 more)

### Community 3 - "Button"
Cohesion: 0.09
Nodes (30): Global Constraints, Plano de Implementação: Onda 1 — Estoque Bloqueado, Formalização, Economia e Usabilidade, Task 1: Migração SQL e Entidades de Domínio (Formalizações e Estoque Bloqueado), Task 2: Provisionamento Automático de Estoque Bloqueado pela Solicitação, Task 4: Card de Formalização no Processo e Cálculo de Economia em Tempo Real, Task 5: Fila de Veredito de Warley no Dashboard e Destaque de Economia no Portal do Gestor, Task 6: Segmentação de Estoque (Bloqueado, Pronto para Uso, Utilizado, % Liberado), Task 7: Ajustes Imediatos de Usabilidade (Botão Voltar, Visibilidade de Nova Solicitação e Termo Órgão) (+22 more)

### Community 4 - "process-attachment-sheet.tsx"
Cohesion: 0.13
Nodes (20): ComponentShowcase(), fixtureOrder, props, rows, MeetingDialog(), MeetingDialogProps, openProcessAttachment(), ProcessAttachmentSheet() (+12 more)

### Community 5 - "simple-table.tsx"
Cohesion: 0.05
Nodes (84): columns, Kind, kinds, processRows, RouteFixture(), rows, titles, ApprovalQueueProps (+76 more)

### Community 6 - "result.ts"
Cohesion: 0.07
Nodes (98): react, AuditPage(), AuditPageProps, Content(), metadata, one(), AdministrationPage(), Content() (+90 more)

### Community 7 - "InMemoryContractRepository"
Cohesion: 0.05
Nodes (9): InMemoryContractRepository, FailingRepository, InMemoryCouncilRepository, InMemoryMeetingRepository, MeetingDetails, InMemoryPurchaseRequestRepository, InMemoryTransferRepository, setup() (+1 more)

### Community 8 - "processes/actions.ts"
Cohesion: 0.13
Nodes (19): Option, ArchiveProcessAction(), ProcessActions(), ProcessActionsProps, GovernanceTab(), GovernanceTabProps, BASE_PROPS, changeProcessStatusFormAction() (+11 more)

### Community 9 - "pdf.ts"
Cohesion: 0.16
Nodes (23): pdf-lib, branding(), download(), GET(), demoCouncilIds(), hasOperationalData(), savingsForExport(), ACTION_LABELS (+15 more)

### Community 10 - "ProcessFormalization"
Cohesion: 0.09
Nodes (22): FormalizationCardProps, ContractingTabProps, calculateSavings(), contractedItemSchema, FormalizationStatus, formalizationStatuses, formalizationStatusSchema, HomologateFormalizationInput (+14 more)

### Community 11 - "public.purchase_requests"
Cohesion: 0.04
Nodes (55): public.append_commitment_event(), public.create_contract_with_ata(), public.append_commitment_event(), public.save_ata(), public.save_contract(), public.save_purchase_request(), trg_ata_commitments_immutable, trg_ata_extensions_immutable (+47 more)

### Community 12 - "apply_all.sql"
Cohesion: 0.04
Nodes (104): administrative_processes_responsible_id_idx, calendar_appointments_scope_date_idx, contract_ata_items_contract_id_idx, contract_ata_process_insert, contract_ata_process_update, contract_receipt_lines_contract_idx, contracts_ata_id_idx, council_memberships_one_director (+96 more)

### Community 13 - "processes.ts"
Cohesion: 0.06
Nodes (48): Task 1: Migração SQL e Modelo de Domínio para Artefatos Adicionais (`OUTRO`), AttachmentForProgress, attachmentIdSchema, prepareUploadSchema, uploadDocumentSchema, refreshCompletion(), CLEANUP_WAIT_DAYS, CleanupDecision (+40 more)

### Community 14 - "Tarefas"
Cohesion: 0.06
Nodes (32): Ordem e checkpoints, Regras, Roadmap de implementação, Tarefas, UX-01 — Verificar isolamento E2E existente, UX-02 — Tornar compra/recebimento íntegros, UX-03 — Verificar policy e guards por serviço, UX-04 — Corrigir ajuste e linhas de solicitação (+24 more)

### Community 15 - "purchases/service.ts"
Cohesion: 0.08
Nodes (26): Task 4: Justificativa Obrigatória para Encerramento Incompleto (< 100%), 6. Estratégia de Testes, Props, PurchaseRequest, PurchaseRequestEvent, RequestStatus, changeRequestStatus(), PurchaseRequestStatus (+18 more)

### Community 16 - "fail"
Cohesion: 0.09
Nodes (11): 3.3. Repositório e Camada de Domínio, Attachment, MeetingRepository, Meeting, MeetingService, AdministrativeProcess, RetentionService, guard() (+3 more)

### Community 17 - "ProcessService"
Cohesion: 0.14
Nodes (30): Contratos de serviço, InMemoryAtaRepository, activeAta(), manager(), setup(), InMemoryAuditRepository, AuditService, ContractService (+22 more)

### Community 18 - "vitest"
Cohesion: 0.11
Nodes (31): vitest, loadLookupsMock, loadScreenMock, loadScreenMock, loadLookupsMock, loadScreenMock, { loadScreenMock, loadLookupsMock }, input (+23 more)

### Community 19 - "documentation-tab.tsx"
Cohesion: 0.11
Nodes (38): Task 2: Interface de Artefatos Adicionais no Drawer e na Página do Processo, Task 6: Painel Lateral (*Sheet*) de Anexagem Rápida em `/processos`, 4.3. Componente `ProcessAttachmentSheet` em `/processos`, ArchiveDocumentButton(), CompactDocumentFile, CompactDocumentRow(), handleDownload(), handleFileSelected() (+30 more)

### Community 20 - "package.json"
Cohesion: 0.06
Nodes (42): eslintConfig, dependencies, @base-ui/react@^1.9.0, cn@^0.5.2, gsap@^3.15.0, @gsap/react@^2.1.2, lucide-react@^1.66.0, mammoth@^1.13.0 (+34 more)

### Community 21 - "purchases/service.test.ts"
Cohesion: 0.14
Nodes (15): InMemoryDocumentRepository, InMemoryFormalizationRepository, createProcessWithProgress(), Ctx, PDF, InMemoryInventoryRepository, InMemoryProcessRepository, requestInReview() (+7 more)

### Community 22 - "solicitacoes/[id]/page.tsx"
Cohesion: 0.08
Nodes (40): Content(), metadata, RequestPage(), metadata, RequestsPage(), Fact(), PlanDossierCard(), citedInstruments() (+32 more)

### Community 23 - "inventory.ts"
Cohesion: 0.12
Nodes (20): MovementType, StockBalance, keyOf(), StockKey, StockMutation, StockRow, StockState, createMaterialSchema (+12 more)

### Community 24 - "identity/service.ts"
Cohesion: 0.14
Nodes (17): STAFF_CATEGORIES, STAFF_CATEGORY_LABELS, assignMembershipSchema, councilFields, createCouncilSchema, MembershipDirectory, removeMembershipSchema, updateCouncilSchema (+9 more)

### Community 25 - "unwrap"
Cohesion: 0.10
Nodes (7): SupabaseMembershipRepository, SupabaseNotificationRepository, SupabaseDocumentRepository, toAttachment(), SupabaseRetentionRepository, toIso(), unwrap()

### Community 26 - "public.profiles"
Cohesion: 0.09
Nodes (43): administrative_processes_responsible_membership, check_staff_membership, private.check_process_responsible_membership(), private.check_staff_membership(), private.has_council_access(), private.has_council_role(), private.has_request_access(), public.administrative_processes (+35 more)

### Community 27 - "transfers.ts"
Cohesion: 0.18
Nodes (10): TransferStatus, TransferRepository, advanceTransferSchema, requestTransferSchema, Transfer, TransferEvent, TransferItem, SupabaseTransferRepository (+2 more)

### Community 28 - "home-overview.tsx"
Cohesion: 0.16
Nodes (15): BigStat(), ChartCard(), HomeOverview(), HomeOverviewProps, PROCESS_BAR, PROCESS_LABEL, baseAtas, baseContracts (+7 more)

### Community 29 - "public.purchase_requests"
Cohesion: 0.13
Nodes (27): contract_ata_items_ata_item_id_idx, contract_receipt_line_integrity, idx_purchase_request_events_actor_id, idx_purchase_request_items_ata_item_id, idx_stock_balances_material_id, private.business_error(), private.check_contract_ata_process(), private.check_contract_receipt_line() (+19 more)

### Community 30 - "Proposta funcional — página inicial Warley Gestão Operacional"
Cohesion: 0.13
Nodes (14): 1. Diagnóstico da página atual, 2. Hierarquia proposta, 3. Wireframe detalhado, 4. Fluxos de acesso rápido, 7. Plano incremental, 8. Critérios de validação, Decisões para aprovação, Estoque e materiais (+6 more)

### Community 31 - "atas/service.ts"
Cohesion: 0.11
Nodes (20): AtaBalance, CouncilAllocation, ATA_INITIAL_YEARS, ATA_LEGAL_BASIS, ATA_MAX_EXTENSIONS, AtaValidityStatus, ataValidityStatus(), currentEndDate() (+12 more)

### Community 32 - "public.profiles"
Cohesion: 0.10
Nodes (35): public.administrative_processes, public.ata_allocations, public.ata_commitments, public.ata_extensions, public.ata_items, public.attachments, public.contract_amendments, public.contracts (+27 more)

### Community 33 - "detailed-pdf.ts"
Cohesion: 0.16
Nodes (13): files, migrationsDir, outFile, root, GET(), DetailedReport, clean(), detailedReportPdf() (+5 more)

### Community 34 - "detailed/route.ts"
Cohesion: 0.20
Nodes (12): GET(), DetailedFilter, DetailedKind, first(), kinds, parseDetailedFilter(), loadReportNames(), localDate() (+4 more)

### Community 35 - "direct-upload.test.ts"
Cohesion: 0.13
Nodes (6): declared(), newProcess(), PDF, sha(), InMemoryStorage, StoragePort

### Community 36 - "identity/actions.ts"
Cohesion: 0.16
Nodes (12): credentialsSchema, emailSchema, homeForCurrentUser(), newPasswordSchema, requestPasswordRecoveryAction(), signInAction(), signOutAction(), updatePasswordAction() (+4 more)

### Community 37 - "request-template.ts"
Cohesion: 0.09
Nodes (34): mammoth, xlsx, POST(), GET(), detectRequestDocument(), extractRequestDocumentText(), extractSpreadsheetText(), extractWordText() (+26 more)

### Community 38 - "20261102000006_fk_indexes.sql"
Cohesion: 0.05
Nodes (39): on_auth_user_created, public.handle_new_user(), public.apply_stock_mutation(), public.save_transfer(), trg_stock_movements_immutable, idx_administrative_processes_created_by, idx_attachments_council_id, idx_attachments_type_code (+31 more)

### Community 39 - "identity.ts"
Cohesion: 0.23
Nodes (6): CouncilRepository, Council, CouncilRow, SupabaseCouncilRepository, toCouncil(), toRow()

### Community 40 - "meetings/service.ts"
Cohesion: 0.13
Nodes (20): changeMeetingStatus(), MEETING_TRANSITIONS, ActionItem, actionItemSchema, changeMeetingStatusSchema, meetingDetailsSchema, MeetingMinutes, minutesSchema (+12 more)

### Community 41 - "inventory/service.ts"
Cohesion: 0.08
Nodes (49): buildStockEntrySources(), RECEIVABLE, StockEntryItem, CommitmentEventType, CommitRequest, computeAtaBalance(), validateAllocations(), validateCommitment() (+41 more)

### Community 42 - "sidebar-nav.tsx"
Cohesion: 0.31
Nodes (11): NAV_ITEMS, NavItem, CollapsedGroup(), ExpandedGroup(), ExpandedHome(), isItemActive(), matchesPath(), resolveInitialOpen() (+3 more)

### Community 43 - "app-shell.tsx"
Cohesion: 0.21
Nodes (11): NavigationFixture(), AuthenticatedShell(), AppLayout(), AccessContext, isRequestOnly(), AppShell(), AppShellProps, getServerSidebarSnapshot() (+3 more)

### Community 44 - "analysis.ts"
Cohesion: 0.32
Nodes (9): generateReportAnalysis(), analysisSchema, auditSources(), fallbackReportAnalysis(), operationalSources(), parseReportAnalysis(), ReportAnalysis, ReportSource (+1 more)

### Community 45 - "groq.ts"
Cohesion: 0.11
Nodes (27): BriefingCard(), BriefingFallback(), BRIEFING_SYSTEM_PROMPT, BriefingFacts, briefingSchema, briefingUsesOnlyKnownNumbers(), coerceBriefing(), extractJsonObjects() (+19 more)

### Community 46 - "auth-stage.tsx"
Cohesion: 0.26
Nodes (6): AuthLayout(), NotFound(), AuthStage(), PILLARS, BrandMark(), BrandMarkProps

### Community 47 - "contracting-mode.ts"
Cohesion: 0.60
Nodes (3): isProcessContractingMode(), needsAta(), PROCESS_CONTRACTING_MODES

### Community 48 - "Input"
Cohesion: 0.08
Nodes (32): @base-ui/react, cn, AtaMaterialLine, AtaMaterialsValues(), buildDrafts(), parseMoney(), ProductField(), ProductFieldProps (+24 more)

### Community 49 - "relatorios/page.tsx"
Cohesion: 0.14
Nodes (20): ACTION_LABELS, AuditTrailFilters, AuditTrailTab(), AuditTrailTabProps, ENTITY_LABELS, extractJustificationOrDetails(), formatActionLabel(), formatEntityLabel() (+12 more)

### Community 50 - "detailed.ts"
Cohesion: 0.44
Nodes (9): auditEvents(), buildDetailedReport(), date(), followedProcessIds(), inRange(), money(), n(), productivity() (+1 more)

### Community 51 - "check-supabase.mjs"
Cohesion: 0.22
Nodes (7): admin, anon, bucket, env, opts, results, TABLES

### Community 52 - "ref_node_fs"
Cohesion: 0.13
Nodes (10): evidence, routes, sanitizeText(), sanitizeUrl(), destinations, @playwright/test@^1.65.1, envFiles, envNames (+2 more)

### Community 53 - "notifications/service.ts"
Cohesion: 0.06
Nodes (29): Lookup, notificationDestination(), NotificationReference, notificationResourceKey(), resolveNotificationDestinations(), ata, contract, ALERT_MILESTONES (+21 more)

### Community 54 - "getSession"
Cohesion: 0.07
Nodes (32): Arquitetura (estado atual da implementação), Banco: privilégios e schema `private`, Concorrência e atomicidade, Jobs (Vercel Cron), Sessão e autenticação, Visão geral, ai@^7.0.159, @ai-sdk/groq@^4.0.74 (+24 more)

### Community 55 - "suppliers/schemas.ts"
Cohesion: 0.38
Nodes (7): checkDigit(), formatCnpj(), isValidCnpj(), onlyDigits(), createSupplierSchema, supplierFields, updateSupplierSchema

### Community 56 - "log"
Cohesion: 0.15
Nodes (13): GET, GET, isCronAuthorized(), createCronHandler(), CronHandlerOptions, createSupabaseJobRunRepository(), SupabaseJobRunRepository, JobOutcome (+5 more)

### Community 57 - "media-actions.ts"
Cohesion: 0.18
Nodes (15): MeetingFile(), getUrl(), AUDIO_TYPES, MeetingMediaPanel(), openSavedAudio(), saveAudio(), MeetingOption, confirmMeetingAudioAction() (+7 more)

### Community 58 - "createSessionClient"
Cohesion: 0.12
Nodes (17): Conclusões classificadas e prioridade revisada, Diagnóstico validado de UX, Escopo e confiança, Fase 0 — capacidade e resultados finais, Limites e cobertura, Sistema e limites, UX-17 — Recovery, callback e falha de provedor, @supabase/ssr@^0.12.7 (+9 more)

### Community 59 - "contracts.ts"
Cohesion: 0.11
Nodes (14): @supabase/supabase-js, contractedMaterialsByProcess(), HoldItemInput, HoldRow, addAmendmentSchema, closeContractSchema, ContractAtaItem, linkContractProcessSchema (+6 more)

### Community 60 - "MembershipRepository"
Cohesion: 0.14
Nodes (4): MembershipRepository, InMemoryMembershipRepository, MembershipRecord, StaffCategory

### Community 61 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 62 - "new-ata-form.tsx"
Cohesion: 0.15
Nodes (17): matchPdfItems(), NewAtaForm(), Option, ProcessOption, RequestMaterial, suggestAtaNumber(), SupplierOption, ataStepFormAction() (+9 more)

### Community 63 - "price-research-form.tsx"
Cohesion: 0.22
Nodes (16): CurrencyFixture(), buildInitialDrafts(), PriceResearchForm(), PriceResearchSummary(), saveProcessPriceResearch(), PriceResearchItemInput, PriceResearchLine, priceResearchLineTotal() (+8 more)

### Community 64 - "RetentionRepository"
Cohesion: 0.17
Nodes (6): InMemoryRetentionRepository, RetentionRepository, CleanupRun, RetentionAuthorization, RetentionHold, HoldRow

### Community 65 - "db.ts"
Cohesion: 0.08
Nodes (22): MeetingStatus, AtomicDecision, AtomicReceipt, LinkedRequestNotes, MeetingRow, SupabaseMeetingRepository, toMeeting(), toPayload() (+14 more)

### Community 67 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 68 - "toast-store.ts"
Cohesion: 0.16
Nodes (15): geistMono, jakarta, metadata, RootLayout(), dismissToast(), emit(), EMPTY, listeners (+7 more)

### Community 69 - "atas.ts"
Cohesion: 0.16
Nodes (10): CommitmentEvent, AtaStatus, AtaRow, CommitmentRow, SupabaseAtaRepository, toAta(), toCommitment(), toPayload() (+2 more)

### Community 70 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 71 - "callback-server.mjs"
Cohesion: 0.12
Nodes (10): nextConfig, repoRoot, app, auth, authState, build, handle, require (+2 more)

### Community 72 - "file-upload.tsx"
Cohesion: 0.23
Nodes (11): ALLOWED_EXTENSIONS_LABEL, ALLOWED_FILE_TYPES, MAX_UPLOAD_BYTES, validateFileMeta(), FileUpload(), handleFile(), handleFiles(), onDrop() (+3 more)

### Community 73 - "Design Spec: Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel""
Cohesion: 0.11
Nodes (17): 1. Contexto e Problema, 2. Objetivos e Não-Objetivos, 3.1. Topo & Briefing Executivo de IA, 3.2. Régua de Métricas Estratégicas (4 KPIs Mestres), 3.3. Grid Balanceado em 2 Colunas (50 / 50), 3.4. Rodapé Limpo, 3. Especificação Detalhada da Página "Visão Geral" (`/dashboard`), 4.1. Topo & Barra de Atalhos Rápidos (+9 more)

### Community 74 - "Global Constraints"
Cohesion: 0.29
Nodes (6): Global Constraints, Plano de Implementação: Onda 2 — Pedidos de Materiais, Justificativas e Trilha de Auditoria, Task 3: Server Actions e Interfaces de Pedidos no Portal do Órgão e Fila de Warley, Task 5: Trilha de Auditoria Multidimensional (Filtros Avançados no Serviço e Adapters), Task 6: Reformulação da Página de Relatórios e Tela de Auditoria com Abas e Filtros, Task 7: Consolidação Geral, `db:bundle`, `db:check`, Testes 100% e Build

### Community 76 - "process-view.tsx"
Cohesion: 0.07
Nodes (47): react-dom, AtaBalancePanel(), AtaBalanceRow, buildAtaBalanceRows(), AtaPage(), Content(), metadata, buildHoldRows() (+39 more)

### Community 77 - "ActionForm"
Cohesion: 0.10
Nodes (46): RetentionForms(), MembershipForms(), StaffCategoryForm(), EditCouncilForm(), NewCouncilForm(), AmendmentForm(), NewMaterialForm(), MinimumForm() (+38 more)

### Community 78 - "20261102000001_identity.sql"
Cohesion: 0.36
Nodes (12): on_auth_user_created, private.has_council_access(), private.has_council_role(), private.is_central_admin(), public.audit_logs, public.council_memberships, public.councils, public.handle_new_user() (+4 more)

### Community 79 - "import-pca-crcpi-2027.mjs"
Cohesion: 0.12
Nodes (26): assertOk(), buildNote(), cleanText(), contractingForm(), groupLabel(), loadEnv(), main(), moneyBr() (+18 more)

### Community 80 - "contracts/service.ts"
Cohesion: 0.10
Nodes (26): CouncilWorkspaceProps, AtaExtension, ExtensionRequest, AtaView, original, addAmendment(), AmendmentInput, ContractAmendment (+18 more)

### Community 81 - "whatsapp.ts"
Cohesion: 0.53
Nodes (4): formatWhatsapp(), onlyDigits(), parseWhatsapp(), WhatsappParse

### Community 84 - "Global Constraints"
Cohesion: 0.33
Nodes (5): Global Constraints, Plano de Implementação: Onda 3 — Documentos Adicionais nos Processos, Centralização da Navegação e UI de Reuniões, Task 3: Centralização do Módulo Acompanhamento na Navegação Lateral, Task 4: Modernização de UI/UX do Módulo de Reuniões, Task 5: Consolidação Geral, `db:bundle`, `db:check`, Testes 100% e Build

### Community 85 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, db:bundle, db:check, db:seed-demo, dev, e2e, lint (+3 more)

### Community 86 - "Especificação de Design: Vínculo Solicitação-Processo e Painel Rápido de Anexagem"
Cohesion: 0.13
Nodes (14): 1. Visão Geral e Contexto, 2. Requisitos e Casos de Uso, 3.1. Banco de Dados (PostgreSQL / Supabase), 3.2. Sequenciamento de Processos (`nextProcessNumber`), 3. Arquitetura e Modelo de Dados, 4.1. Formulário em `/solicitacoes/nova`, 4.2. Card em `/solicitacoes/[id]`, 4. Design de Interface (UI/UX) (+6 more)

### Community 87 - "public.record_meeting_evidence"
Cohesion: 0.14
Nodes (16): public.save_meeting(), idx_meeting_action_items_meeting_id, idx_meeting_action_items_responsible_id, idx_meetings_created_by, idx_meetings_minutes_registered_by, keep_meeting_task_completion, private.keep_meeting_task_completion(), public.meeting_attendance (+8 more)

### Community 88 - "2. Requisitos e Casos de Uso"
Cohesion: 0.13
Nodes (14): 1. Visão Geral e Objetivos, 2. Requisitos e Casos de Uso, 3.1. Migração PostgreSQL / Supabase, 3.2. Serviços e Ações, 3. Modelo de Dados e Arquitetura, 4. Segurança, Permissões e Auditoria, 5. Estratégia de Testes, Especificação de Design: Onda 1 — Estoque Bloqueado, Formalização, Economia e Usabilidade (+6 more)

### Community 89 - "Arquitetura proposta"
Cohesion: 0.13
Nodes (14): Arquitetura proposta, Ações e integridade, Consultas, atualização e performance, Estados explícitos, Estrutura lógica existente a preservar, Formulários e acessibilidade, Indicadores e domínios, Integrações e segurança operacional (+6 more)

### Community 90 - "Proposta de experiência simplificada"
Cohesion: 0.14
Nodes (13): Decisões pendentes e salvaguardas, Diagnóstico, Exemplos de tela, Fluxos atuais versus proposta, Início proposto, Menu proposto, Nomes recomendados, Objetivo e limites (+5 more)

### Community 91 - "time.ts"
Cohesion: 0.05
Nodes (62): AgendaBoard(), dateLabel(), FormState, hours, monthLabel(), MonthPlan, Option, Person (+54 more)

### Community 92 - "orders/schemas.ts"
Cohesion: 0.10
Nodes (18): MaterialOrderFilter, ApproveMaterialOrderInput, approveMaterialOrderSchema, CancelMaterialOrderInput, cancelMaterialOrderSchema, CreateMaterialOrderInput, createMaterialOrderItemSchema, createMaterialOrderSchema (+10 more)

### Community 93 - "contracting-tab.tsx"
Cohesion: 0.08
Nodes (38): AtaValidityField(), applyStart(), onBrChange(), firstDayOfMonth(), QuickDateButton(), validStartDateFromInput(), CloseContractForm(), ContractAtaOption (+30 more)

### Community 94 - "Fluxos atuais e ideais"
Cohesion: 0.33
Nodes (5): Escopo e leitura das evidências, Fluxos atuais e ideais, Fluxos por módulo e rota, Limites, prioridade e aceitação global, Perfis e regras transversais

### Community 95 - "ErrorState"
Cohesion: 0.50
Nodes (4): GlobalError(), DataSourceUnavailableState(), ErrorState(), StateShell()

### Community 96 - "3. Subsistema 2: Justificativas para Conclusão Incompleta (< 100%)"
Cohesion: 0.67
Nodes (3): 3.1 Encerramento de Processo com Documentação Parcial, 3.2 Recebimento de Materiais com Saldo Pendente, 3. Subsistema 2: Justificativas para Conclusão Incompleta (< 100%)

### Community 97 - "process-history.ts"
Cohesion: 0.36
Nodes (7): buildProcessHistory(), DOCUMENT_LABEL, documentPlacementDates(), documentTypeLabel(), ProcessHistoryInput, REQUEST_EVENT_TITLE, toIso()

### Community 98 - "InventoryService"
Cohesion: 0.08
Nodes (23): Task 3: Serviço de Formalização e Veredito de Warley (`FormalizationService`), Task 1: Migração SQL e Modelo de Domínio de Pedidos de Materiais (`material_orders`), Task 2: Serviços de Domínio e Repositórios de Pedidos de Materiais, 6. Estratégia de Testes, Material, InventoryService, approveMaterialOrder(), approveOrder (+15 more)

### Community 100 - "concorrencia.sh"
Cohesion: 0.60
Nodes (4): PATH, reserve_client(), send_entry(), concorrencia.sh script

### Community 110 - "Fase 1 — Descoberta e Arquitetura (fonte da verdade)"
Cohesion: 0.17
Nodes (11): 10. Riscos, 1. Regras confirmadas (imutáveis sem decisão do usuário), 2. Decisões pendentes (bloqueios reais), 3. Hipóteses técnicas (documentadas), 4. Mapa de arquitetura, 5. Modelo relacional (núcleo, refinado), 6. Matriz de permissões (resumo), 7. Máquinas de estado (+3 more)

### Community 112 - "Global Constraints"
Cohesion: 0.25
Nodes (7): Global Constraints, Redesign Visual e Proporcional de "Visão Geral" e "Meu Painel" Implementation Plan, Task 1: Refatoração do componente compartilhado `KpiCard`, Task 2: Redesign Executivo do Briefing de IA (`BriefingCard`), Task 5: Modal de Agendamento de Reuniões no Meu Painel (`MeetingDialog`), Task 6: Reestruturação do Meu Painel em 4 KPIs e Grid 2 Colunas Balanceadas, Task 7: Verificação Integrada de Qualidade (Testes, Typecheck e Build)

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

### Community 118 - "material-order-dialog.tsx"
Cohesion: 0.11
Nodes (24): OrderQueue(), handleApprove(), handleConfirmReject(), OrderQueueProps, PendingOrderItem, AvailableStockItem, MaterialOrderDialog(), MaterialOrderDialogProps (+16 more)

### Community 121 - "Execução local, deploy e backups"
Cohesion: 0.25
Nodes (7): Aplicar o banco (migrations 0001–0007 + seed + bucket), Backups, Deploy (Vercel + Supabase), Execução local, deploy e backups, Local sem Docker (validação do SQL), Primeiro acesso (cadastro somente por convite, P7), Projeto Supabase e variáveis (estado real)

### Community 126 - "Validação realmente executada"
Cohesion: 0.29
Nodes (6): 1. Projeto Supabase real (`wdefwnmqcdomupdiorbo`) — NÃO foi alterado, 2. Postgres 16 local (descartável) com stub do Supabase, 3. Aplicação, 4. Limitações resolvidas nesta rodada, Bugs encontrados pelos testes e corrigidos, Validação realmente executada

### Community 129 - "Checklist de execução"
Cohesion: 0.29
Nodes (6): Checklist de execução, Checklist UX-27 — hierarquia do dashboard por perfil, Portões, Preparação executada, Regressão e critérios transversais, Verificações por rota

### Community 130 - "Execução dos blocos 1 e 2"
Cohesion: 0.29
Nodes (6): Decisões adicionais dos blocos 1 e 2, Decisões pendentes do bloco 3, Estado por ID, Execução dos blocos 1 e 2, Restrições e resultados de navegador, Verificações após correções

### Community 131 - "next"
Cohesion: 0.07
Nodes (12): FixtureReady(), FixtureLayout(), nextConfig, next, metadata, NewCouncilPage(), CouncilPickerProps, metadata (+4 more)

### Community 133 - "Pendências e limitações conhecidas"
Cohesion: 0.33
Nodes (5): Decisões do usuário ainda abertas, Limitações de projeto, O que depende do usuário, Pendências e limitações conhecidas, Validação (ver `07-validacao-executada.md`)

### Community 134 - "repositories.ts"
Cohesion: 0.11
Nodes (8): GET(), getServices(), SupabaseProcessRepository, SupabaseStorage, toProcess(), SupabaseSupplierRepository, createSupabaseRepositories(), systemRuntime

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

### Community 139 - "Warleysales — Prontidão para produção"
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

### Community 150 - "ok"
Cohesion: 0.10
Nodes (16): FormalizationService, SavingsSummary, Actor, ANY_MEMBER, authorize(), can(), MANAGER, MANAGER_OPERATOR (+8 more)

### Community 154 - "AuditEntry"
Cohesion: 0.18
Nodes (10): AuditRepository, parseDateRange(), AuditEntry, AuditFilter, AuditResult, NewAuditEntry, AuditRow, parseDateRange() (+2 more)

### Community 161 - "selectAll"
Cohesion: 0.15
Nodes (11): Arquitetura e caminho dos dados, Auditoria de desempenho do Warley, Diagnóstico executivo, Frontend, API e banco, Gargalos priorizados, IA, Implementação posterior à auditoria, Matriz de regressão (+3 more)

### Community 173 - "20261110000003_material_orders.sql"
Cohesion: 0.36
Nodes (8): idx_material_order_items_material, idx_material_order_items_order, idx_material_orders_council, idx_material_orders_created_at, idx_material_orders_requested_by, idx_material_orders_status, public.material_order_items, public.material_orders

### Community 175 - "movement-form.tsx"
Cohesion: 0.17
Nodes (17): StockEntrySource, EntryFromProcessForm(), isLedgerType(), LedgerType, Line, MovementForm(), MovementFormProps, newLine() (+9 more)

### Community 180 - "container.ts"
Cohesion: 0.06
Nodes (32): AuditRecorder, sanitizeFileName(), SIGNATURES, startsWith(), pdf, ValidatedFile, validateUpload(), DocumentRepository (+24 more)

## Knowledge Gaps
- **1 isolated node(s):** `PATH`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 954 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **32 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ok()` connect `ok` to `runAction`, `lucide-react`, `Button`, `result.ts`, `processes.ts`, `purchases/service.ts`, `fail`, `vitest`, `documentation-tab.tsx`, `purchases/service.test.ts`, `solicitacoes/[id]/page.tsx`, `inventory.ts`, `identity/service.ts`, `atas/service.ts`, `identity/actions.ts`, `identity.ts`, `meetings/service.ts`, `inventory/service.ts`, `groq.ts`, `relatorios/page.tsx`, `detailed.ts`, `container.ts`, `notifications/service.ts`, `media-actions.ts`, `MembershipRepository`, `price-research-form.tsx`, `db.ts`, `atas.ts`, `process-view.tsx`, `ActionForm`, `contracts/service.ts`, `time.ts`, `InventoryService`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **What connects `PATH` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `runAction` be split into smaller, more focused modules?**
  _Cohesion score 0.0673274094326726 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `runAction`, `lucide-react`, `Button`, `process-attachment-sheet.tsx`, `simple-table.tsx`, `result.ts`, `next`, `processes/actions.ts`, `pdf.ts`, `ProcessFormalization`, `processes.ts`, `purchases/service.ts`, `ProcessService`, `documentation-tab.tsx`, `package.json`, `purchases/service.test.ts`, `solicitacoes/[id]/page.tsx`, `ok`, `identity/service.ts`, `home-overview.tsx`, `atas/service.ts`, `detailed-pdf.ts`, `detailed/route.ts`, `direct-upload.test.ts`, `request-template.ts`, `meetings/service.ts`, `inventory/service.ts`, `sidebar-nav.tsx`, `analysis.ts`, `groq.ts`, `movement-form.tsx`, `Input`, `relatorios/page.tsx`, `contracting-mode.ts`, `container.ts`, `notifications/service.ts`, `getSession`, `suppliers/schemas.ts`, `log`, `media-actions.ts`, `createSessionClient`, `contracts.ts`, `new-ata-form.tsx`, `price-research-form.tsx`, `callback-server.mjs`, `deadlinePriority`, `process-view.tsx`, `contracts/service.ts`, `whatsapp.ts`, `time.ts`, `contracting-tab.tsx`, `process-history.ts`, `InventoryService`, `material-order-dialog.tsx`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Should `lucide-react` be split into smaller, more focused modules?**
  _Cohesion score 0.09696969696969697 - nodes in this community are weakly interconnected._
- **Why does `fail()` connect `fail` to `runAction`, `Button`, `process-attachment-sheet.tsx`, `result.ts`, `processes/actions.ts`, `processes.ts`, `purchases/service.ts`, `vitest`, `documentation-tab.tsx`, `purchases/service.test.ts`, `ok`, `inventory.ts`, `identity/service.ts`, `atas/service.ts`, `identity/actions.ts`, `identity.ts`, `meetings/service.ts`, `inventory/service.ts`, `groq.ts`, `relatorios/page.tsx`, `detailed.ts`, `container.ts`, `notifications/service.ts`, `media-actions.ts`, `contracts.ts`, `MembershipRepository`, `price-research-form.tsx`, `db.ts`, `atas.ts`, `ActionForm`, `contracts/service.ts`, `time.ts`, `InventoryService`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.09358974358974359 - nodes in this community are weakly interconnected._