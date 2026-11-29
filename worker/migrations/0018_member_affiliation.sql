-- 소속 (사용자 결정 2026-11-29): a member's home club or team, a field of its own so the 회원 명단 can be narrowed by it.
-- Until now it lived inside the organisers' memo (0013), which only organisers read; 소속 is shown on the member lists.
ALTER TABLE members ADD COLUMN affiliation TEXT NOT NULL DEFAULT '' CHECK (length(affiliation) <= 40);
