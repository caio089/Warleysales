alter table public.calendar_appointments
  add column root_id uuid references public.calendar_appointments(id),
  add column parent_id uuid references public.calendar_appointments(id),
  add column source_type text,
  add column source_id text,
  add column source_href text,
  add column event_type text not null default 'compromisso',
  add column status text not null default 'agendado',
  add column outcome text,
  add column reschedule_reason text,
  add column completed_at timestamptz,
  add column created_at timestamptz not null default now(),
  add constraint calendar_appointments_source_pair_check check (
    (source_type is null and source_id is null) or
    (source_type is not null and source_id is not null)
  ),
  add constraint calendar_appointments_event_type_check check (
    event_type in ('reuniao', 'contrato', 'ata', 'processo', 'sessao_publica', 'tarefa', 'compromisso')
  ),
  add constraint calendar_appointments_status_check check (
    status in ('agendado', 'realizado', 'cancelado')
  ),
  add constraint calendar_appointments_outcome_length_check check (outcome is null or length(outcome) <= 2000),
  add constraint calendar_appointments_reason_length_check check (reschedule_reason is null or length(reschedule_reason) <= 1000);

create index calendar_appointments_root_idx on public.calendar_appointments (root_id, starts_at);
create index calendar_appointments_source_idx on public.calendar_appointments (source_type, source_id, starts_at);
create unique index calendar_appointments_source_root_unique
  on public.calendar_appointments (source_type, source_id)
  where parent_id is null and source_type is not null and source_id is not null;

revoke update on public.calendar_appointments from authenticated;
grant update (status, outcome, reschedule_reason, completed_at)
  on public.calendar_appointments to authenticated;
grant insert (
  id, council_id, title, description, starts_at, ends_at, root_id, parent_id,
  source_type, source_id, source_href, event_type, status, outcome,
  reschedule_reason, completed_at
) on public.calendar_appointments to authenticated;

create or replace function public.schedule_calendar_follow_up(
  p_previous_id uuid,
  p_council_id uuid,
  p_title text,
  p_description text,
  p_event_type text,
  p_source_type text,
  p_source_id text,
  p_source_href text,
  p_previous_starts_at timestamptz,
  p_previous_ends_at timestamptz,
  p_outcome text,
  p_reason text,
  p_next_starts_at timestamptz,
  p_next_ends_at timestamptz
) returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare
  previous_row public.calendar_appointments%rowtype;
  previous_key uuid;
  chain_root uuid;
  next_key uuid := gen_random_uuid();
begin
  if p_previous_id is null and (p_source_type is null or p_source_id is null) then
    raise exception 'O evento precisa ter uma origem identificada.';
  end if;
  if length(btrim(coalesce(p_outcome, ''))) < 3 then
    raise exception 'Informe o que aconteceu nesta etapa.';
  end if;
  if length(btrim(coalesce(p_reason, ''))) < 3 then
    raise exception 'Informe o motivo ou objetivo do próximo acompanhamento.';
  end if;
  if p_previous_ends_at <= p_previous_starts_at or p_next_ends_at <= p_next_starts_at then
    raise exception 'Os horários informados são inválidos.';
  end if;

  if p_previous_id is not null then
    select * into previous_row
      from public.calendar_appointments
      where id = p_previous_id and council_id = p_council_id
      for update;
    if not found then
      raise exception 'Compromisso anterior não encontrado.';
    end if;
    if previous_row.status <> 'agendado' then
      raise exception 'Esta ocorrência já foi concluída ou cancelada.';
    end if;

    previous_key := previous_row.id;
    chain_root := coalesce(previous_row.root_id, previous_row.id);
    update public.calendar_appointments
      set status = 'realizado', outcome = btrim(p_outcome),
          reschedule_reason = btrim(p_reason), completed_at = now()
      where id = previous_row.id;

    p_title := previous_row.title;
    p_description := previous_row.description;
    p_event_type := previous_row.event_type;
    p_source_type := previous_row.source_type;
    p_source_id := previous_row.source_id;
    p_source_href := previous_row.source_href;
  else
    previous_key := gen_random_uuid();
    chain_root := previous_key;
    insert into public.calendar_appointments (
      id, council_id, title, description, starts_at, ends_at, event_type,
      source_type, source_id, source_href, status, outcome,
      reschedule_reason, completed_at
    ) values (
      previous_key, p_council_id, p_title, coalesce(p_description, ''),
      p_previous_starts_at, p_previous_ends_at, p_event_type,
      p_source_type, p_source_id, p_source_href, 'realizado', btrim(p_outcome),
      btrim(p_reason), now()
    );
  end if;

  insert into public.calendar_appointments (
    id, council_id, title, description, starts_at, ends_at, root_id, parent_id,
    source_type, source_id, source_href, event_type, status
  ) values (
    next_key, p_council_id, p_title, coalesce(p_description, ''),
    p_next_starts_at, p_next_ends_at, chain_root, previous_key,
    p_source_type, p_source_id, p_source_href, p_event_type, 'agendado'
  );

  return next_key;
end;
$$;

revoke all on function public.schedule_calendar_follow_up(
  uuid, uuid, text, text, text, text, text, text,
  timestamptz, timestamptz, text, text, timestamptz, timestamptz
) from public, anon;
grant execute on function public.schedule_calendar_follow_up(
  uuid, uuid, text, text, text, text, text, text,
  timestamptz, timestamptz, text, text, timestamptz, timestamptz
) to authenticated;
