-- 비밀번호 재설정은 저장된 생년월일로 (사용자 결정 2026-11-29). 0015 kept only the year because the six birthday digits
-- are a member's first login number; the user now wants an organiser's reset to put a member back on exactly that number
-- instead of a random one shown once (a random one locked the only organiser out on 2026-11-29). So the six digits are
-- kept, readable by organisers on the member's page. The cost: anyone reading the database can sign in as a member
-- still on their birthday (must_change). Members who set their own PIN are not exposed by it. Members registered
-- before this have none until an organiser enters it (the reset asks for it once).
ALTER TABLE members ADD COLUMN birthday TEXT CHECK (birthday IS NULL OR (length(birthday) = 6 AND birthday NOT GLOB '*[^0-9]*'));
