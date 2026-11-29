const genders = { '': '미기재', male: '남성', female: '여성', other: '기타' };

export function genderChoices() {
  return Object.entries(genders);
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

// TODAY at the top of both homes (사용자 결정 2026-11-29): the day of the month made big ("29일 일정") so today stands out,
// and "일정이 없습니다" under it when nothing is on today. day is today's YYYY-MM-DD (Asia/Seoul).
export function todayHead(day, hasEvent) {
  return `<header class="today-head"><p class="today-label">TODAY</p><h2 class="today-date"><strong>${Number(day.slice(8, 10))}일</strong> 일정</h2>${
    hasEvent ? '' : '<p class="today-empty">일정이 없습니다</p>'}</header>`;
}
