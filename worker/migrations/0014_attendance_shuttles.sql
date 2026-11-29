-- 콕 2개 (사용자 결정 2026-11-29): whether a member handed in two shuttlecocks with the day's check-in, counted apart from
-- 줄서기 인정. Only a column is added: 0 for every existing record, so nothing a club sees changes until organisers tick it.
ALTER TABLE attendance ADD COLUMN shuttles INTEGER NOT NULL DEFAULT 0 CHECK (shuttles IN (0, 1));
