# 꼬리표 찾아보기 (D22 실습 1)

- 날짜: 2026-12-10
- 확인 방법: ego-browser로 링크를 직접 열어 주소창과 페이지를 봤어요.

## 1. 링크

| 항목 | 내용 |
|---|---|
| 사이트 | 빠르크의 3분강좌 (park3min.com, 티스토리 블로그) |
| 페이지 | 애프터이펙트 기초 강좌 10강 키프레임 애니메이션 : 포지션 (2019-08-16 글) |
| 전체 주소 | `https://park3min.com/534?utm_source=chatgpt&utm_medium=referral&utm_campaign=animation_tutorials` |
| ? 뒤 | `utm_source=chatgpt&utm_medium=referral&utm_campaign=animation_tutorials` |
| 꼬리표를 붙여 열었을 때 | 꼬리표가 없는 주소와 같은 글이 열려요. |

## 2. 한 칸씩 읽기 (& 마다 끊기)

| 꼬리표 | 값 | 뜻 |
|---|---|---|
| utm_source (어디서) | `chatgpt` | ChatGPT 답변에 나온 링크를 눌러서 왔어요. |
| utm_medium (어떤 방식으로) | `referral` | 광고(cpc)나 메일(email)이 아니에요. 다른 사이트가 소개해 준 링크(추천 유입)예요. |
| utm_campaign (어느 홍보) | `animation_tutorials` | '애니메이션 강좌' 묶음이에요. 키프레임 애니메이션 같은 강좌 글을 한 덩어리로 묶어 세요. |

**눈에 띈 점**
- 수업에서 본 ChatGPT 자동 꼬리표는 `utm_source=chatgpt.com` 하나뿐이었어요.
- 이 링크는 source가 `chatgpt`(.com 없음)이고, medium과 campaign까지 세 칸이 다 채워져 있어요.
- 그래서 ChatGPT가 자동으로 붙인 꼬리표가 아니라, **사람이 직접 만든 꼬리표**일 가능성이 커요. 이 링크가 처음 어디에 실렸는지는 확인하지 못했어요.
- 광고 표시(gclid · fbclid)는 없어요. 광고로 들어온 링크가 아니에요.

## 3. 판단

**이 회사는 ChatGPT 답변을 보고 들어온 사람이 '애니메이션 강좌' 글 묶음으로 몇 명이나 오는지를 세요.**

### 우리 링크에 가져올 것
- **source · medium · campaign 세 칸을 모두 채우기.**
  - 우리도 `utm_source` · `utm_medium` · `utm_campaign`을 다 적고 있어요.
  - 그러면 어드민에서 "어디서 · 어떤 자리에서 · 어느 글로" 왔는지 세 가지로 나눠 볼 수 있어요.
- **campaign 이름은 글 차수가 아니라 내용 묶음으로도 지을 수 있어요.**
  - 예: `night_walk`처럼 지으면 같은 주제의 글끼리 모아 비교할 수 있어요.
- **AI 답변 유입은 따로 셀 수 있어요.**
  - 우리 어드민에서 `chatgpt.com`으로 들어온 방문은 지금 '그 밖'에 섞여요.
  - 늘어나면 채널 칸을 따로 둘지 정해요.
