create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text,
  created_at timestamptz default now()
);

create table if not exists exercises (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  category text not null,
  primary_muscle text not null,
  secondary_muscles text[] default '{}',
  equipment text not null,
  image_url text,
  instructions text,
  is_custom boolean default false,
  created_by uuid references profiles(id) on delete cascade,
  created_at timestamptz default now()
);

create table if not exists workout_templates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  name text not null,
  split_type text not null,
  created_at timestamptz default now()
);

create table if not exists workout_days (
  id uuid primary key default gen_random_uuid(),
  template_id uuid not null references workout_templates(id) on delete cascade,
  day_of_week int not null,
  label text not null,
  focus text not null
);

create table if not exists workout_day_exercises (
  id uuid primary key default gen_random_uuid(),
  workout_day_id uuid not null references workout_days(id) on delete cascade,
  exercise_id uuid not null references exercises(id) on delete cascade,
  order_index int not null,
  target_sets int not null,
  target_reps_min int not null,
  target_reps_max int not null,
  target_rir numeric not null default 2,
  notes text
);

create table if not exists workout_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  workout_day_id uuid references workout_days(id) on delete set null,
  session_date date not null default current_date,
  status text not null default 'active',
  created_at timestamptz default now()
);

create table if not exists performed_sets (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references workout_sessions(id) on delete cascade,
  exercise_id uuid not null references exercises(id) on delete cascade,
  set_number int not null,
  reps int not null,
  weight_kg numeric not null,
  rir_user numeric,
  rir_estimated numeric,
  e1rm_estimated numeric,
  created_at timestamptz default now()
);

alter table profiles enable row level security;
alter table workout_templates enable row level security;
alter table workout_days enable row level security;
alter table workout_day_exercises enable row level security;
alter table workout_sessions enable row level security;
alter table performed_sets enable row level security;
alter table exercises enable row level security;

create policy "Users can read their own profile" on profiles for select using (auth.uid() = id);
create policy "Users can update their own profile" on profiles for update using (auth.uid() = id);
create policy "Users can insert their own profile" on profiles for insert with check (auth.uid() = id);

create policy "Users can read global exercises and own exercises" on exercises
for select using (created_by is null or created_by = auth.uid());

create policy "Users can create own exercises" on exercises
for insert with check (created_by = auth.uid());

create policy "Users can manage own templates" on workout_templates
for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "Users can manage days through own templates" on workout_days
for all using (
  exists (select 1 from workout_templates wt where wt.id = template_id and wt.user_id = auth.uid())
) with check (
  exists (select 1 from workout_templates wt where wt.id = template_id and wt.user_id = auth.uid())
);

create policy "Users can manage day exercises through own templates" on workout_day_exercises
for all using (
  exists (
    select 1 from workout_days wd
    join workout_templates wt on wt.id = wd.template_id
    where wd.id = workout_day_id and wt.user_id = auth.uid()
  )
) with check (
  exists (
    select 1 from workout_days wd
    join workout_templates wt on wt.id = wd.template_id
    where wd.id = workout_day_id and wt.user_id = auth.uid()
  )
);

create policy "Users can manage own sessions" on workout_sessions
for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "Users can manage sets through own sessions" on performed_sets
for all using (
  exists (select 1 from workout_sessions ws where ws.id = session_id and ws.user_id = auth.uid())
) with check (
  exists (select 1 from workout_sessions ws where ws.id = session_id and ws.user_id = auth.uid())
);

insert into exercises (name, slug, category, primary_muscle, secondary_muscles, equipment, image_url, instructions)
values
  ('Bench Press', 'bench-press', 'push', 'Chest', array['Triceps', 'Front delts'], 'Barbell', null, 'Schouderbladen vast, voeten stevig en gecontroleerd drukken.'),
  ('Lat Pulldown', 'lat-pulldown', 'pull', 'Lats', array['Biceps', 'Upper back'], 'Cable machine', null, 'Trek ellebogen naar beneden met borst hoog.'),
  ('Back Squat', 'back-squat', 'legs', 'Quads', array['Glutes', 'Hamstrings', 'Core'], 'Barbell', null, 'Brace je core en hou de bar boven je middenvoet.')
on conflict (slug) do nothing;
