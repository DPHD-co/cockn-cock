-- 썬콕19의 부제 (사용자 결정 2026-11-29): "일요 배드민턴 모임"이 아니라 "배드민턴 모임". Only the one row it was set on by
-- 0005_club_issuing.sql, and only while it still reads the old words, so a subtitle changed in the 총괄 콘솔 stays.
UPDATE clubs SET subtitle = '배드민턴 모임' WHERE id = 'suncok19' AND subtitle = '일요 배드민턴 모임';
