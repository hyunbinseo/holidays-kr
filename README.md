# @hyunbinseo/holidays-kr

South Korea's public holidays (incl. substitute, temporary, and election days) from the official gazette. No API calls: data ships as static JS modules.

우주항공청이 관보에 발표하는 월력요항을 기반으로 대한민국 공휴일 여부와 명칭을 확인합니다. 대체공휴일·임시공휴일·선거일을 포함합니다.

- **API 호출 없음**: 공휴일 데이터가 패키지에 포함되어 있어 API 키나 요청 한도가 없습니다.
- **필요한 연도만 로드**: 연도별로 나뉜 약 1KB 크기의 파일을 동적 `import`로 불러옵니다.
- **의존성 없음**: ESM 패키지이며 타입스크립트 타입을 기본 제공합니다. Node.js는 18 이상이 필요합니다.

캘린더 구독 주소와 `JSON`, `CSV`, `ICS` 파일은 [GitHub](https://github.com/hyunbinseo/holidays-kr#readme)에서 안내합니다.

## 설치

```sh
pnpm i @hyunbinseo/holidays-kr
```

설치 없이 CDN에서 불러올 수도 있습니다. 링크의 `<major>`를 사용할 [메이저 버전](https://www.npmjs.com/package/@hyunbinseo/holidays-kr?activeTab=versions)으로 바꿉니다.

```text
https://esm.sh/@hyunbinseo/holidays-kr@<major>
https://cdn.jsdelivr.net/npm/@hyunbinseo/holidays-kr@<major>/+esm
https://unpkg.com/@hyunbinseo/holidays-kr@<major>?module
```

```html
<script type="module">
	import { isHoliday } from '<URL>';

	await isHoliday('2026-01-01'); // true
</script>
```

## 업데이트

새 연도의 월력요항이 발표되거나 임시공휴일 등이 추가로 지정되면 새 버전으로 배포됩니다. **최신 데이터를 사용하려면 설치한 패키지를 업데이트해야 합니다.**

메이저 버전을 올릴 때는 [업그레이드 안내](https://github.com/hyunbinseo/holidays-kr/blob/main/MIGRATION.md)를 참고합니다.

## 사용법

### 날짜 조회

`YYYY-MM-DD` 문자열 또는 `Date` 객체를 받습니다.

```js
import { getHolidayNames, isHoliday } from '@hyunbinseo/holidays-kr';

await isHoliday('2026-01-01'); // true
await isHoliday('2026-01-02'); // false

await getHolidayNames('2026-06-03'); // ['전국동시지방선거']
await getHolidayNames('2025-05-05'); // ['어린이날', '부처님 오신 날']
await getHolidayNames('2026-05-04'); // null
```

### `Date` 객체와 시간대

`Date` 객체는 실행 환경의 시간대와 무관하게 한국 시간(KST) 날짜로 변환해 조회합니다.

```js
// UTC 2025-12-31 15:00 = KST 2026-01-01 00:00
await isHoliday(new Date('2025-12-31T15:00:00Z')); // true
await isHoliday(new Date('2026-01-01T00:00:00+09:00')); // true
```

### 연도별 데이터

한 해의 공휴일 전체가 필요하면 `getHolidayPreset`을 사용합니다.

```js
import { getHolidayPreset } from '@hyunbinseo/holidays-kr';

const y2026 = await getHolidayPreset('2026');

y2026['2026-12-25']; // ['기독탄신일']
'2026-01-02' in y2026; // false
```

```jsonc
// y2026
{
	"2026-01-01": ["1월 1일"],
	"2026-02-16": ["설날 전날"],
	// ...
	"2026-12-25": ["기독탄신일"],
}
```

### 정적 `import`

동적 `import` 없이 연도별 데이터를 불러올 수도 있습니다.

```js
import { y2026 } from '@hyunbinseo/holidays-kr/all';

'2026-01-01' in y2026; // true
```

### 오류 처리

'공휴일 아님'과 '알 수 없음'을 구분할 수 있도록, 잘못된 입력이나 수록되지 않은 연도는 오류를 던집니다.

```js
await isHoliday('2026-02-30'); // TypeError (존재하지 않는 날짜)
await isHoliday(new Date('')); // RangeError (유효하지 않은 Date 객체)
await isHoliday('2017-01-01'); // RangeError (수록되지 않은 연도)
```

## 수록 기준

- 2018년부터 월력요항이 발표된 연도까지 수록합니다.
- 법률에 명시된 공휴일은 그 명칭을 따릅니다. (예: 크리스마스가 아닌 [기독탄신일][공휴일에 관한 법률])
- 공휴일이 아닌 국경일은 제외합니다. (예: 2025년까지의 제헌절)
- 지방 공휴일은 제외합니다. (예: 4ㆍ3희생자 추념일)

[공휴일에 관한 법률]: https://www.law.go.kr/%EB%B2%95%EB%A0%B9/%EA%B3%B5%ED%9C%B4%EC%9D%BC%EC%97%90%EA%B4%80%ED%95%9C%EB%B2%95%EB%A5%A0
