const genders = { '': '미기재', male: '남성', female: '여성', other: '기타' };

// The choices are 남성 and 여성 only (사용자 결정 2026-11-29). A member saved before with none (or 기타) keeps it: the form
// then shows an empty 선택 until someone picks (genderField), and the name tag still reads it (genders).
export function genderChoices() {
  return [['male', genders.male], ['female', genders.female]];
}
export function genderField(current = '') {
  return Object.hasOwn({ male: 1, female: 1 }, current) ? genderChoices() : [['', '선택'], ...genderChoices()];
}

// 급수 (사용자 결정 2026-11-29): S, then A to F; '' is 미기재.
const grades = ['S', 'A', 'B', 'C', 'D', 'E', 'F'];
export function gradeChoices() {
  return [['', '미기재'], ...grades.map(grade => [grade, `${grade}급`])];
}

// What the 회원 명단 says under a name: 급수 and age, as the club writes them ("B급 · 46세"). The age is this year minus
// the year of birth (연 나이), since only the year is kept (migrations/0015).
export function memberFacts(member, year) {
  return [member.grade ? `${member.grade}급` : '', member.birthYear ? `${year - member.birthYear}세` : ''].filter(Boolean);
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
// own: 일정 없음 and a way to the 일정 tab (todayBox). day is today's YYYY-MM-DD (Asia/Seoul).
const weekdays = '일월화수목금토';
export function todayHead(day) {
  return `<p class="today-date"><span class="today-label">TODAY</span> <strong>${Number(day.slice(5, 7))}월 ${Number(day.slice(8, 10))}일</strong> ${weekdays[new Date(`${day}T00:00:00Z`).getUTCDay()]}요일</p>`;
}
export function todayBox(day, count, more) {
  return `<section class="today-card" aria-label="오늘 일정">${todayHead(day)}<p class="today-empty">${count ? `일정 ${count}개` : '일정 없음'}</p>${more}</section>`;
}
