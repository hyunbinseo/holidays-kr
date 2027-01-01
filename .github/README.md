# 대한민국의 공휴일

우주항공청이 관보에 발표하는 월력요항[^1] 기반 대한민국 공휴일·기념일 데이터입니다. 기본 캘린더의 [잘못된 공휴일 정보]와 달리 대체공휴일·임시공휴일·선거일까지 정확히 포함합니다.

API 키 없이 세 가지 형태로 사용할 수 있습니다:

- [공유 캘린더](#공유-캘린더) — 구글, 애플 캘린더 등에서 구독
- [npm 패키지](#npm-패키지) — 자바스크립트에서 네트워크 요청 없이 공휴일을 조회
- [데이터 파일 (JSON, CSV, ICS)](#데이터-파일) — 다운로드하거나 HTTP로 요청

[^1]: 월력요항은 달력 제작의 기준이 되는 자료입니다. [천문법]과 [천문법 시행령]에 따라 작성되어 관보에 게재됩니다.

[천문법]: https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%B2%9C%EB%AC%B8%EB%B2%95
[천문법 시행령]: https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EC%B2%9C%EB%AC%B8%EB%B2%95%20%EC%8B%9C%ED%96%89%EB%A0%B9
[잘못된 공휴일 정보]: https://github.com/hyunbinseo/holidays-kr/discussions/8

## 공유 캘린더

구글[^2], 애플[^3] 캘린더 등에서 아래 주소를 구독합니다.

| 캘린더 | 구독 주소                                               |
| ------ | ------------------------------------------------------- |
| 공휴일 | `https://holidays.hyunbin.page/basic.ics`               |
| 기념일 | `https://holidays.hyunbin.page/anniversaries/basic.ics` |

[^2]: [다른 사람의 Google Calendar 구독하기]의 '링크를 사용하여 공개 캘린더 추가하기'를 참고합니다. 변경사항이 반영되기까지 최대 12시간이 걸릴 수 있습니다.

[^3]: [iCloud 캘린더 구독 사용하기]를 참고합니다.

[다른 사람의 Google Calendar 구독하기]: https://support.google.com/calendar/answer/37100?hl=ko
[iCloud 캘린더 구독 사용하기]: https://support.apple.com/ko-kr/102301

## npm 패키지

자바스크립트 환경에서는 [`@hyunbinseo/holidays-kr`][npm] 패키지로 네트워크 요청 없이 한국 공휴일 여부와 명칭을 확인할 수 있습니다(기념일 제외). 의존성이 없는 ESM 패키지로 타입스크립트 타입을 기본 제공합니다.

```sh
pnpm i @hyunbinseo/holidays-kr
```

`YYYY-MM-DD` 문자열 또는 `Date` 객체를 받습니다.

```js
import { getHolidayNames, getHolidayPreset, isHoliday } from '@hyunbinseo/holidays-kr';

await isHoliday('2025-05-05'); // true
await getHolidayNames('2025-05-05'); // ['어린이날', '부처님 오신 날']
await isHoliday(new Date('2025-12-31T15:00:00Z')); // true (KST 2026-01-01)

const y2026 = await getHolidayPreset('2026');
y2026['2026-12-25']; // ['기독탄신일']
```

CDN(`esm.sh`, `jsDelivr`, `unpkg`) 불러오기, 정적 `import`, 오류 처리 등은 [패키지 문서](/README.md)를 참고합니다.

[npm]: https://www.npmjs.com/package/@hyunbinseo/holidays-kr

## 데이터 파일

[public](/public) 디렉터리의 모든 파일을 `holidays.hyunbin.page`에서 그대로 제공합니다.

예: <https://holidays.hyunbin.page/2025.json>

```text
/2025.json                # 공휴일, 특정 연도 (.csv, .ics 제공)
/basic.json               # 공휴일, 전체 연도 (.ics 제공)
/anniversaries/2025.json  # 기념일, 특정 연도 (.csv, .ics 제공)
/anniversaries/basic.json # 기념일, 전체 연도 (.ics 제공)
```

- CSV: [Google 캘린더 가져오기 형식], UTF-8 BOM (엑셀 호환)
- ICS: iCalendar 표준
- JSON: 날짜별 명칭 배열 (아래 예시)

[Google 캘린더 가져오기 형식]: https://support.google.com/calendar/answer/37118?hl=ko

```jsonc
// 2025.json
{ "2025-01-01": ["1월 1일"], /* ... */ "2025-05-05": ["어린이날", "부처님 오신 날"], /* ... */ }

// basic.json (연도별)
{ "2018": { "2018-01-01": ["1월 1일"], /* ... */ }, /* ... */ }
```

## 수록 기준

- 공휴일은 2018년부터, 기념일은 2022년부터 월력요항이 발표된 연도까지 수록합니다.
- 법률에 명시된 공휴일은 그 명칭을 따릅니다. (예: 크리스마스가 아닌 [기독탄신일][공휴일에 관한 법률])
- 공휴일이 아닌 국경일은 공휴일에서 제외합니다. (예: 2025년까지의 제헌절)
- 지방 공휴일은 공휴일에서 제외합니다. (예: 4ㆍ3희생자 추념일, 기념일에는 수록)

[공휴일에 관한 법률]: https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B3%B5%ED%9C%B4%EC%9D%BC%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0
