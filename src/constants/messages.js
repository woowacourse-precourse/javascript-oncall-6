export const INPUT = Object.freeze({
  WEEK_AND_DAY: '비상 근무를 배정할 월과 시작 요일을 입력하세요> ',
  WEEKDAYS_WORK: '평일 비상 근무 순번대로 사원 닉네임을 입력하세요> ',
  HOLIDAYS_WORK: '휴일 비상 근무 순번대로 사원 닉네임을 입력하세요> ',
});

export const OUTPUT = Object.freeze({
  WORK_TABLE: (month, day, dayOfWeek, name) => `${month}월 ${day}일 ${dayOfWeek} ${name}`,
});
