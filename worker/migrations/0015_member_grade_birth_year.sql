-- 급수와 나이 (사용자 결정 2026-11-29): the club sorts players by 급수 (S to F) and age. Only the year of birth is kept,
-- never the day: the six birthday digits are a member's first login number, so storing them would show it to anyone
-- reading the database. New members get the year from those digits at registration; organisers fill it in for others.
ALTER TABLE members ADD COLUMN grade TEXT NOT NULL DEFAULT '' CHECK (grade IN ('', 'S', 'A', 'B', 'C', 'D', 'E', 'F'));
ALTER TABLE members ADD COLUMN birth_year INTEGER CHECK (birth_year IS NULL OR birth_year BETWEEN 1900 AND 2100);
