# 해 지는 시간 API — 한국천문연구원 출몰시각 정보 (2026-11-30 · 이서림)

- 데이터: 한국천문연구원_출몰시각 정보 — [공공데이터포털 15012688](https://www.data.go.kr/dataset/15012688/openapi.do)
- 이용허락범위: **제한 없음** (공식, 위 페이지)
- 쓰는 곳: 앱 첫 화면 "오늘 해 지는 시간" (완료 기준 D7)
- 인증키: 공공데이터포털에서 활용 신청 → 마이페이지에서 받은 키. **키는 이 저장소에 올리지 않는다**

## 부르는 방법

- 주소: `https://apis.data.go.kr/B090041/openapi/service/RiseSetInfoService/getAreaRiseSetInfo`
- 요청 값

| 이름 | 뜻 | 예 |
|---|---|---|
| `serviceKey` | 인증키 | (각자 키) |
| `locdate` | 날짜 YYYYMMDD | `20261130` |
| `location` | 지역 이름 | `광주` |

- 다른 기능: `getLCRiseSetInfo` (위도 · 경도로 조회, `dnYn` 함께) — 서구 좌표로 부를 때 쓴다 (확인 필요)

PowerShell에서 키 넣기 (창을 닫으면 사라진다)

```powershell
$env:KASI_KEY = "여기에_내_키"
```

PowerShell에서 부르기

```powershell
$r = Invoke-RestMethod "https://apis.data.go.kr/B090041/openapi/service/RiseSetInfoService/getAreaRiseSetInfo" -Body @{ serviceKey = $env:KASI_KEY; locdate = (Get-Date -Format yyyyMMdd); location = "광주" }; $i = $r.response.body.items.item; "일몰 $($i.sunset) / 시민박명(저녁) $($i.civile)"
```

## 실제 호출 결과 (2026-11-30)

- 응답: `resultCode 00 NORMAL SERVICE` · XML
- 광주 기준 좌표: 위도 35.1666660 · 경도 126.8500000

| 항목 | 응답 이름 | 값 | 화면 표시 |
|---|---|---|---|
| 일출 | `sunrise` | `0721` | 07:21 |
| 일몰 | `sunset` | `1721` | **17:21** |
| 시민박명(아침) | `civilm` | `0654` | 06:54 |
| 시민박명(저녁) | `civile` | `1748` | 17:48 (어두워지기 시작) |
| 천문박명(저녁) | `aste` | `1850` | 18:50 (완전히 어두움) |

- 시각은 "HHMM" 문자열로 온다 → 화면에는 가운데에 ":"를 넣어 "17:21"로 보여 준다
- 남은 것: 하루 호출 한도 (페이지에 없음, 확인 필요). 하루 한 번만 받아 두면 이용자 수와 상관없이 호출은 1번이다 (해석)
- 근거 정리: `이서림/spec/my-research.md` 6번
