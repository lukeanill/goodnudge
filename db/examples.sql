-- Good Nudge "In the wild" examples: up to 3 real, well-known sites per principle.
-- Safe to run on its own in Neon > SQL Editor: it only touches the `examples` table, never `principles`.
-- Running it again replaces every example with the rows in this file.
-- (No foreign key to `principles` on purpose: db/schema.sql drops and recreates that table, which a foreign key would block.)

drop table if exists examples;
create table examples (
  principle_id int not null,
  position int not null check (position between 1 and 3),
  site text not null,
  description text not null check (char_length(description) <= 120),
  url text not null check (url like 'https://%'),
  primary key (principle_id, position)
);

-- Anyone can read (the site only reads).

-- ROWS-GO-HERE
