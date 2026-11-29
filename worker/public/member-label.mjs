const genders = { '': '미기재', male: '남성', female: '여성', other: '기타' };

// The choices are 남성 and 여성 only (사용자 결정 2026-11-29); a member saved before with none (or 기타) keeps it until one
// is picked, and the name tag still reads it (genders).
export function genderChoices() {
  return [['male', genders.male], ['female', genders.female]];
}

// 급수 (사용자 결정 2026-11-29): S, then A to F; '' is 미기재.
const grades = ['S', 'A', 'B', 'C', 'D', 'E', 'F'];
export function gradeChoices() {
  return [['', '미기재'], ...grades.map(grade => [grade, `${grade}급`])];
}

// What the 회원 명단 and a member's page say under a name: age, 급수 and 소속, in that order (사용자 결정 2026-11-29,
// "46세 · B급 · 썬콕"). The age is this year minus the year of birth (연 나이).
export function memberFacts(member, year) {
  return [member.birthYear ? `${year - member.birthYear}세` : '', member.grade ? `${member.grade}급` : '', member.affiliation ?? ''].filter(Boolean);
}

// 성별은 이름표 모양으로만 보인다(사용자 결정 2026-11-27, 색은 2026-11-28): 남성 회색 면·여성 진회색 테두리·기타 점선,
// 미기재는 이름만. 화면에는 이름만 있고, 읽기 프로그램은 이름 뒤에 성별을 듣는다(.sr-only).
export function memberNameTag(member, escape) {
  const gender = Object.hasOwn(genders, member.gender) ? member.gender : '';
  const label = gender ? `<span class="sr-only">, ${genders[gender]}</span>` : '';
  return `<strong class="member-label" data-gender="${gender}">${escape(member.name)}${label}</strong>`;
}

// TODAY inside the first card of both homes (사용자 결정 2026-11-29): a grey TODAY and today's date with its day of the
// week, the day of the month bold ("29일 일요일"). It heads today's event card; with nothing on today it is a card of its
// own: 일정 n개 and a way to the 일정 tab (todayBox). With nothing on today there is no card, only one line on the page
// (사용자 결정 2026-11-29: a card for 일정 없음 alone was too much). That line has no 일정 더 보기: on a 375px phone the
// two need 342px of 311px, and the tab bar right below already goes to 일정. day is today's YYYY-MM-DD (Asia/Seoul).
const weekdays = '일월화수목금토';
export function todayHead(day) {
  return `<p class="today-date"><span class="today-label">TODAY</span> <strong>${Number(day.slice(5, 7))}월 ${Number(day.slice(8, 10))}일</strong> ${weekdays[new Date(`${day}T00:00:00Z`).getUTCDay()]}요일</p>`;
}
export function todayBox(day, count, more) {
  if (!count) return `<section class="today-line" aria-label="오늘 일정">${todayHead(day).replace('</p>', ' <span class="today-empty">· 일정 없음</span></p>')}</section>`;
  return `<section class="today-card" aria-label="오늘 일정">${todayHead(day)}<p class="today-empty">일정 ${count}개</p>${more}</section>`;
}

// 일정 줄의 날짜 칸 (시안: 일정 섹션 정보 순서): when, in one column before the title — month.day, then the day of the
// week and the start — in the 운영진 일정 list and the members' 일정 list alike. A weekly 일요 정기 운동 has the same
// title every week, so the date is what tells the rows apart. date is YYYY-MM-DD, time HH:MM.
export function eventWhen(date, time) {
  return `<time class="event-when" datetime="${date}T${time}"><b>${Number(date.slice(5, 7))}.${Number(date.slice(8, 10))}</b><span>${weekdays[new Date(`${date}T00:00:00Z`).getUTCDay()]} ${time}</span></time>`;
}
