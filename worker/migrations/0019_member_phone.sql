-- 전화번호 (사용자 요청 2026-11-29): a member's phone number on their 회원 정보, for organisers only. It is kept as the
-- digits with dashes (010-1234-5678) whatever way it was typed; '' is none. Like the memo it is never on a list the
-- members read (worker/api.mjs roster) nor on the 회원 관리 list itself, only on one member's page.
ALTER TABLE members ADD COLUMN phone TEXT NOT NULL DEFAULT '' CHECK (length(phone) <= 20);
