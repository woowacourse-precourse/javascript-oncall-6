# 📌 프로그램 구현 기능 목록

# 중요 규칙

- 평일 , 휴일 각각 1번씩만 가능
- 순번상 특정 근무자가 연속 2일 근무하게 되는 상황에는, 다음 근무자와 순서를 바꿔 편성한다.
- 법정 공휴일 참고 (8개)

- Input

  - (올바르지 않은 입력을 할 경우 [ERROR]로 시작하는 에러 메시지를 출력 후 다시 입력받기)
  - 평일 순번 또는 휴일 순번의 입력 값이 올바르지 않은 경우, '평일 순번'부터 다시 입력 받는다.

- Output
  - 평일이면서 법정공휴일의 경우에만 요일 뒤에 (휴일) 표기
  - 비상 근무표 출력을 완료하면 프로그램은 종료

## Constants

- [x] error 메시지
- [x] input 메시지
- [x] output 메시지

## Model

- [ ] WeekdaysWorkers
- [ ] HolidaysWorkers
- [ ] Holidays

## View

### InputView

- [ ] 비상 근무 월(숫자) , 시작 요일 입력
- [ ] 평일 비상 근무 입력
- [ ] 휴일 비상 근무 입력
- [ ] InputView Validation 적용

### OutputView

- [x] retryInput
- [ ]

## Controller

- [ ] Controller

## Service

- workService

## Utils

- [x] parseString
- [x] retryInput
- [x] validator

## validator

- [x] 닉네임 중복 X
- [x] 닉네임 최대 5글자

- [x] 근무자 최소 5명
- [x] 근무자 최대 35명

## ✅ Test Code Coverage

- [ ] ApplicationTest 통합 테스트

## 📌 공통 요구사항

- 메서드 15라인 제한
- else 사용 지양 (early return 활용)
- indent 2까지
- 단위 테스트 작성
- "[ERROR]" 프리픽스를 가진 에러 메시지 출력
- 에러 발생 시 해당 부분부터 다시 입력받기
- 단일 책임 원칙
