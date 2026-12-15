# 투자자 리뷰 모음 (review.md)

작성일 : 2026-11-26
용도 : 아침 시황 홈페이지(`김도현/ax/briefing/index.html`)를 투자자에게 도움이 되게 고치려고, 실제 투자자들이 금융 정보 사이트·앱에 남긴 리뷰를 모으고 홈페이지에 반영한 기록
진행 단계 : `김도현/ax/top3.md` 단계 3·8

---

## 1. 어떻게 모았나

| 항목 | 내용 |
|---|---|
| 모은 곳 | App Store 금융·뉴스 앱 리뷰(한국·미국), Trustpilot 금융 정보 사이트 리뷰, 네이버 블로그 투자자 후기 |
| 모은 수 | 중복 제거 후 리뷰 3,040개 (출처 88곳) + 블로그 후기 5편 |
| 이 파일에 담은 수 | **리뷰 500개 (출처 79곳)** + 블로그 5편 = 출처 84곳 |
| 고른 기준 | 정보 배치·가독성·사용성·정확성과 관련된 리뷰만. 한 출처에서 최대 12개까지만 골라 한쪽으로 쏠리지 않게 함 |
| 뺀 것 | Trustpilot의 'finance.yahoo.com' 리뷰(대부분 야후 메일 이야기), 투자 정보와 관계없는 결제·은행 앱(토스·네이버페이·신한 슈퍼SOL·Revolut·SoFi), 같은 내용 반복 리뷰 |
| 못 한 것 | Reddit은 자동 접속을 막아 두어(봇 확인) 가져오지 않음. 목표였던 "100곳·500개" 중 리뷰 500개는 채웠지만 출처는 84곳이에요 |
| 저작권 | 리뷰는 앞부분만 짧게 옮기고(110자 이내) 출처 링크를 달았어요 |

## 2. 리뷰에서 나온 투자자들의 요구 (많이 나온 순)

| 순위 | 주제 | 리뷰 수 | 투자자들이 한 말 (요약) |
|---|---|---|---|
| 1 | 유료 벽·구독 불만 | 186 | 조금 보다가 결제 벽에 막힘. 무엇이 무료이고 무엇이 유료인지 모호함 |
| 2 | 출처·신뢰 | 130 | 출처가 분명하고 사실 중심인 곳(로이터 등)을 믿음. 근거 없는 뉴스는 신뢰를 잃음 |
| 3 | 화면 구성·찾기 어려움·잦은 개편 | 129 | 새 화면으로 바꾸면서 자주 쓰던 정보가 사라지거나 찾기 어려워짐. 한 화면에 모아 달라, 자꾸 바꾸지 말라 |
| 4 | 숫자 정확성·실시간·지연 | 103 | 숫자가 틀리거나 늦게 바뀜(지연 시세, 멈춘 국채 금리, 틀린 실적일) |
| 5 | 한눈에·간결한 요약을 원함 | 93 | 짧고 핵심만, 요약을 맨 앞에. '알아야 할 것'을 먼저 알려 주면 좋다 |
| 6 | 속도·멈춤·로딩 | 91 | 장 열릴 때 멈추거나 느림, 차트·기사가 안 뜸 |
| 7 | 광고·팝업이 정보를 가림 | 76 | 전면 광고·팝업이 숫자와 기사를 가리고, 닫히지 않음 |
| 8 | 편향·사실과 의견 구분 | 65 | 정치색·공포 조장·클릭 유도 제목에 지침. 사실과 의견을 나눠 달라 |
| 9 | 일정·실적 캘린더·알림 | 54 | 경제·실적 캘린더와 알림을 매일 씀. 단, 알림이 너무 많거나 관심 없는 알림은 싫음 |
| 10 | 글자 크기·다크모드·가독성 | 14 | 글자 크기 조절, 밤에 볼 다크 모드, 줄 간격·가독성 |

## 3. 홈페이지에 적용한 것

| 리뷰 요구 | 홈페이지에서 바꾼 것 |
|---|---|
| 요약을 맨 앞에, 한눈에 | 맨 위 "한눈 숫자" 줄(7개 지표) → "오늘 꼭 볼 3가지" 순서. 넓은 화면은 왼쪽 위부터 읽히게(F자 패턴) |
| 사실과 의견 구분, 편향 싫음 | 3가지마다 **사실** / **해석** 표시를 나눔. 소문은 '소문' 표시, 증권사는 "○○증권 의견" |
| 숫자 정확성·지연 | 숫자마다 두 출처 비교(✓ 일치 / ≈ 차이와 이유 / · 1곳), 기준 시각(마감·실시간) 표시 |
| 출처·신뢰 | 모든 문장에 [번호] 각주 → 맨 아래 출처 목록으로 이어짐 |
| 광고·팝업 | 광고·팝업 없음, 외부 스크립트는 글꼴 1개만 |
| 일정·실적 캘린더 | 일정표에 중요도(★)·예상·이전 값, 휴장·조기 종료는 노란 줄로 강조 |
| 관심 없는 정보가 많음 | "내 관심 분야" 3칸(반도체·AI·우주항공)만, 좋은 소식·나쁜 소식·소문을 함께 |
| 글자 크기·다크 모드 | 글자 크게/작게 버튼, 어둡게 버튼(이 컴퓨터에 기억), 가장 작은 글자 12px 이상 |
| 화면이 자꾸 바뀜·찾기 어려움 | 고정된 순서(핵심 3 → 숫자 → 관심 분야 → 일정 → 리포트 → 출처), 모바일은 위쪽 바로가기 메뉴 |
| 유료 벽·구독 불만 | 무료·로그인 없이 열리는 출처만 씀. 유료 내용은 가져오지 않고 "로그인 필요"로만 표시 |
| 속도 | 파일 하나(HTML)로 바로 열림, 차트 그림 없음 |
| 아침에 짧게 (블로그) | 5분 안에 읽히게 3가지 + 숫자 + 일정만 위쪽에, 토닥 소재는 맨 아래 |

## 4. 블로그 후기 (네이버)

| # | 출처 | 요약 |
|---|---|---|
| B1 | [네이버 블로그 — 주식 시황 보는 법, 하루 10분 장전·장마감 브리핑 루틴](https://blog.naver.com/wtfullstory/224458369575) | 미국 마감 → 국내 영향 → 일정 순서로 다섯 가지가 한 화면에 있으면 5분이면 끝난다. 뉴스의 '사실'과 '해석'을 나눠 읽어야 한다. |
| B2 | [네이버 블로그 — 간밤 미국 증시를 모닝콜로 듣는 '인사이트 알람' 후기](https://blog.naver.com/tbtb21567/224457759378) | 양치하거나 옷 입으면서 간밤 시장을 음성으로 듣는 게 좋고, 놓친 부분은 다시 들을 수 있다. |
| B3 | [네이버 블로그 — 무료 경제뉴스레터를 카톡처럼 받는 법](https://blog.naver.com/ollina_log/224485343126) | 매일 아침 6시 30분에 날씨·증시·뉴스레터 요약을 한 번에 받는 방식이 편하다. |
| B4 | [네이버 블로그 — 인베스팅닷컴 프로 후기](https://blog.naver.com/18alsrb/224438095609) | 무료 버전으로 지수·환율·원자재를 먼저 보고, 경제 캘린더와 실적 캘린더를 특히 자주 쓴다. |
| B5 | [네이버 블로그 — 갤럭시 Z 폴드8과 키움증권 영웅문](https://blog.naver.com/techcheckbook/224446810277) | 스크롤 없이 비중·수익률·평가액을 한눈에 보는 가로 화면의 가독성이 좋다. |

## 5. 페르소나 검토 (정보 위계 · 가독성 · 사용성)

검토 방법 : 데스크톱(1280px)·모바일(390px) 화면을 찍어 보고, 아래 사람들의 입장에서 3가지 기준을 확인했어요. 고친 뒤 다시 찍어서 확인하는 과정을 3번 반복했어요.

| 페르소나 | 상황 | 정보 위계 | 가독성 | 사용성 | 고친 것 |
|---|---|---|---|---|---|
| 나 (김도현) | 평일 6시, 출근 준비 중 5분. 반도체·AI·우주항공, 쇼츠 소재 | 1차 : 숫자 표가 길어서 관심 분야가 아래로 밀림 | 괜찮음 | 1차 : 다음에 무엇을 볼지 없음 | 맨 위 한눈 숫자 줄, 3가지마다 "다음에 볼 것", 모바일은 관심 분야를 숫자보다 위로 |
| 처음 투자하는 사람 | 용어를 잘 모름 | 3가지 요약이 맨 앞이라 좋음 | 1차 : SOX·CFD·근원 PCE 같은 말이 어려움 | 출처 번호를 눌러 원문으로 갈 수 있음 | 용어 풀이 추가 (필라델피아 반도체, CFD = 지수를 따라가는 상품, 근원 PCE = 미국 물가 지표) |
| 50~60대 투자자 | 작은 글씨가 힘듦 | 괜찮음 | 1차 : 가장 작은 글자 10.5px | 글자 크기 버튼이 위에 보임 | 최소 글자 12px, 기본 16px, 글자 크게·작게 버튼 (14~19px) |
| 출근길 모바일 사용자 | 한 손, 세로 화면 | 1차 : 숫자를 보려면 오래 내려야 함 | 2차 : 상태줄이 3줄 | 1차 : 숫자 표가 4칸이라 줄바꿈으로 깨짐 | 한눈 숫자 줄(옆으로 넘김), 표를 3칸으로 줄이고 출처 비교는 이름 아래로, 상태줄 압축, 위쪽 바로가기 메뉴 |
| 단기 매매하는 사람 | 장 시간·휴장이 중요 | 1차 : 다음 개장 시간 없음 | 괜찮음 | 휴장·조기 종료 강조는 좋음 | 상태줄에 "다음 국내 개장 11/27 (금) 09:00" 추가 |
| 장기 투자자 | 소음보다 큰 흐름 | 금리·심리·리포트가 한 화면에 있음 | 괜찮음 | 소문과 사실 구분이 좋음 | 소문 표시, 증권사 리포트 칸 유지 |
| 색을 구분하기 어려운 사람 | 빨강·파랑 구분 어려움 | — | 색 말고도 ▲▼ 화살표와 글자 표시(좋은 소식·나쁜 소식)가 있음 | — | 색에만 기대지 않게 유지 |
| 밤에 보는 사람 | 어두운 방 | — | 1차 : 다크 모드 없음 → 추가 후 확인 | 설정이 다음에도 기억됨 | 어둡게 버튼, 컴퓨터 설정(다크)을 따라감 |

## 6. 출처별 리뷰 수

| 출처 | 리뷰 수 |
|---|---|
| Trustpilot morningbrew.com | 12 |
| App Store(us) Reuters - Breaking World News | 12 |
| Trustpilot tradingview.com | 12 |
| App Store(us) Seeking Alpha: News & Analysis | 12 |
| App Store(us) Stock Master: Investing Stocks | 12 |
| App Store(us) Barron’s - Investing Insights | 12 |
| App Store(kr) KB M-able - KB증권의 대표 MTS | 12 |
| Trustpilot seekingalpha.com | 12 |
| App Store(us) Yahoo Finance: Stocks, Markets | 12 |
| App Store(us) CNBC: Stock Market & Business | 12 |
| App Store(kr) Investing.com: 주가차트 & 금융뉴스 제공 | 12 |
| App Store(us) TipRanks Stock Market Analysis | 12 |
| App Store(us) Investor's Business Daily | 12 |
| App Store(us) Stock Scanner Screener AI | 12 |
| App Store(kr) 업비트 - 국가대표 디지털 자산 거래소 | 12 |
| Trustpilot investing.com | 12 |
| App Store(us) Vanguard: Save, Invest, Retire | 12 |
| App Store(us) Alinea: Automated Investing | 12 |
| App Store(kr) 신한 SOL증권 - 대표MTS | 12 |
| App Store(kr) 상상인증권 New MTS | 12 |
| App Store(kr) 도미노 - 모든 투자를 관리하세요 | 11 |
| Trustpilot zacks.com | 11 |
| App Store(us) Webull: Investing & Trading | 11 |
| App Store(us) Firstrade: Invest & Trade | 11 |
| App Store(kr) 키움증권 영웅문S#(NEW) | 11 |
| App Store(us) Crypto.com: Trade Every Market | 11 |
| Trustpilot barchart.com | 10 |
| Trustpilot benzinga.com | 9 |
| Trustpilot marketwatch.com | 9 |
| Trustpilot bloomberg.com | 8 |
| Trustpilot stocktwits.com | 8 |
| Trustpilot wsj.com | 8 |
| Trustpilot morningstar.com | 8 |
| Trustpilot etrade.com | 7 |
| Trustpilot tipranks.com | 6 |
| App Store(kr) 주식 | 6 |
| Trustpilot marketbeat.com | 6 |
| Trustpilot thinkorswim.com | 6 |
| Trustpilot fool.com | 5 |
| Trustpilot fidelity.com | 5 |
| Trustpilot fiscal.ai | 5 |
| App Store(us) etoro: Trade & Invest | 5 |
| Trustpilot robinhood.com | 5 |
| Trustpilot moomoo.com | 4 |
| Trustpilot webull.com | 4 |
| Trustpilot tastytrade.com | 4 |
| Trustpilot investorplace.com | 4 |
| Trustpilot simplywall.st | 4 |
| Trustpilot nasdaq.com | 4 |
| Trustpilot ig.com | 3 |
| Trustpilot stockanalysis.com | 3 |
| Trustpilot stockrover.com | 3 |
| Trustpilot stocktitan.net | 3 |
| Trustpilot marketscreener.com | 3 |
| Trustpilot cnbc.com | 3 |
| Trustpilot interactivebrokers.com | 3 |
| Trustpilot stockcharts.com | 3 |
| Trustpilot etoro.com | 3 |
| Trustpilot ft.com | 2 |
| Trustpilot freetrade.io | 2 |
| Trustpilot tradestation.com | 2 |
| Trustpilot finimize.com | 2 |
| Trustpilot finbox.com | 2 |
| Trustpilot koyfin.com | 2 |
| Trustpilot tradingeconomics.com | 1 |
| Trustpilot briefing.com | 1 |
| Trustpilot thestreet.com | 1 |
| Trustpilot investopedia.com | 1 |
| Trustpilot trendspider.com | 1 |
| Trustpilot ycharts.com | 1 |
| Trustpilot degiro.com | 1 |
| Trustpilot stockunlock.com | 1 |
| App Store(kr) 서울경제신문 | 1 |
| Trustpilot finchat.io | 1 |
| Trustpilot investors.com | 1 |
| Trustpilot gurufocus.com | 1 |
| Trustpilot public.com | 1 |
| Trustpilot m1.com | 1 |
| Trustpilot saxo.com | 1 |

## 7. 리뷰 500개 (원문 앞부분)

| # | 출처 | 별점 | 주제 | 리뷰 (앞부분) |
|---|---|---|---|---|
| 1 | [App Store(kr) 도미노 - 모든 투자를 관리하세요](https://apps.apple.com/kr/app/id1540576519) | 1 | 숫자 정확성, 화면 구성, 유료 벽 | 유료구독을 하면 실시간 시세나 그래프 표현이 제대로 나오나요? 홈화면에서 종목별 그래프가 잘 표출안되고 시세도 업데이트가 잘안되네요 |
| 2 | [App Store(kr) 도미노 - 모든 투자를 관리하세요](https://apps.apple.com/kr/app/id1540576519) | 5 | 한눈에, 화면 구성 | 일부 보유주식의 배당금이 아예 나오질 않아요. 메인화면에서는 평가금 얼만지도 다 보이는데 배당 탭만 들어가면 안 나오네요. 처음엔 잘 나오다가 갑자기요. 원인을 모르겠네요.. |
| 3 | [App Store(kr) 도미노 - 모든 투자를 관리하세요](https://apps.apple.com/kr/app/id1540576519) | 3 | 한눈에 | 오랜만에 어플정리할겸 살펴보다 이 앱이 있는걸 봤어요. 오래 안봤다가 들어간거라 잘 모르는데. 여기에 자산이 주식으로 얼마 있다고 나오는데. 어카운트인포나 토스처럼 전체 자산 확인 시엔 안나와요. … |
| 4 | [App Store(kr) 도미노 - 모든 투자를 관리하세요](https://apps.apple.com/kr/app/id1540576519) | 2 | 숫자 정확성 | 좋은 어플이고 기능이 좋다 다만 마이데이터 연동해도 실시간으로 그걸 못 따라가는데 그게 의미가 있겠음 가장 기본적인게 안됨 1. 주식이 액면분할했는데 몇달이 지났는데도 그걸 인식을 못함(500:1 … |
| 5 | [App Store(kr) 도미노 - 모든 투자를 관리하세요](https://apps.apple.com/kr/app/id1540576519) | 1 | 유료 벽 | 미래에셋 증권 계좌는 연동이 안돼요 만료되었다고 떠서 연동을 100번을 넘게 해봤는데도 안됩니다 오류 좀 해결해주세요 구독도 하고 있단 말이에요 ㅠㅠ |
| 6 | [App Store(kr) 도미노 - 모든 투자를 관리하세요](https://apps.apple.com/kr/app/id1540576519) | 1 | 유료 벽 | 매리츠 증권 연동 안됨 이메일도 보냄 추후 조치 1도 없음 1년 동안 구독 하고 했는데 ㅈ같네요 구독 취소하고 토스 자산 관리 쓰렵니다. |
| 7 | [App Store(kr) 도미노 - 모든 투자를 관리하세요](https://apps.apple.com/kr/app/id1540576519) | 2 | 유료 벽 | 월별 배당금 수익율 관리가 잘 되어서 유료 구독하다 어느 순간부터 종목이 하나씩 안 보이더니 이젠 배당 내역이 오류가 많아서 구독 취소합니다. |
| 8 | [App Store(kr) 도미노 - 모든 투자를 관리하세요](https://apps.apple.com/kr/app/id1540576519) | 4 | 화면 구성 | 다 괜찮은데 같은 주식 여러개로 나와서 기업 이미지 안 나오는 거 불편해요 |
| 9 | [App Store(kr) 도미노 - 모든 투자를 관리하세요](https://apps.apple.com/kr/app/id1540576519) | 5 | 숫자 정확성 | 완전 정확은 아니여도 대략배당금 확인하는데 유용하게 사용하고 있었는데 해외배당이 어느순간 사라졌어요 왜그런가요? |
| 10 | [App Store(kr) 도미노 - 모든 투자를 관리하세요](https://apps.apple.com/kr/app/id1540576519) | 1 | 화면 구성 | 앱 ui도 기능도 정말 제스타일이라 이 앱과 평생함께하고싶은데 오류가 갈수록 심해져요 거래를 하지 않있는데 제 총실현손익이 매일 바뀌고.. 월별 추이도 안맞고 바뀌고 배당도 마찬가지 평가수익도 마찬… |
| 11 | [App Store(kr) 도미노 - 모든 투자를 관리하세요](https://apps.apple.com/kr/app/id1540576519) | 1 | 유료 벽 | 유료구독자인데 기존에 정상이던 추이 차트가 구독한 이후 이상하게 나와서 문의 메일을 계속 보냈는데 한참이 지나도 답변이 1도 없네요. 너무 짜증나서 리뷰 남깁니다. 구독 이후 서비스기 더 엉망이 되… |
| 12 | [App Store(kr) 상상인증권 New MTS](https://apps.apple.com/kr/app/id6455837410) | 5 | 한눈에, 화면 구성 | 메인 화면이 간결해서 좋네요 디자인에 공을 많이 들인 것 같습니다! 매도바로받기와 이자바로받기는 덤~ㅎㅎ |
| 13 | [App Store(kr) 상상인증권 New MTS](https://apps.apple.com/kr/app/id6455837410) | 5 | 한눈에, 글자 크기 | 다른 증권사 보다 확실히 가독성이 뛰어난거 같아요 깔끔합니다! |
| 14 | [App Store(kr) 상상인증권 New MTS](https://apps.apple.com/kr/app/id6455837410) | 5 | 한눈에, 화면 구성 | 해외주식 준다 해서 깔았는데 1차 이벤트했을 때보다 더 나아진듯?? UI도 깔끔해서 좋아요 |
| 15 | [App Store(kr) 상상인증권 New MTS](https://apps.apple.com/kr/app/id6455837410) | 5 | 한눈에, 화면 구성 | 단순해보이지만 있을 건 다 있는 알찬 어플 이것저것 복잡한 주식 어플보다는 저는 이 어플이 제일 단순명료해서 좋네요 |
| 16 | [App Store(kr) 상상인증권 New MTS](https://apps.apple.com/kr/app/id6455837410) | 5 | 한눈에, 화면 구성 | 거래할때 간편하게 주문하는사람 위주로 메뉴가 구성되어있고 메뉴들이 간단해서 보기도 쉽네요 상상인증권 민트색도 이쁘네요 자주 이용하고싶어요 |
| 17 | [App Store(kr) 상상인증권 New MTS](https://apps.apple.com/kr/app/id6455837410) | 1 | 화면 구성 | 출근해서 들어가니 업데이트로 휴대폰인증, 신분증인증, 계좌인증 세가지 다시 하라하는데 요새 누가 실물 민중이나 운전면허증 회사에 들고 다녀요? 필수로 필요할거였으면 앱 업데이트에 따른 재로그인이 필… |
| 18 | [App Store(kr) 상상인증권 New MTS](https://apps.apple.com/kr/app/id6455837410) | 5 | 화면 구성 | Mts 개편되고 더 보기좋고 편해요 해외주식 매도하고 바로 입금되는것도 짱좋아요 |
| 19 | [App Store(kr) 상상인증권 New MTS](https://apps.apple.com/kr/app/id6455837410) | 5 | 한눈에 | 민트색으로 청량감을 주는 디자인이 넘 맘에 드네요. 관심종목 등록 시 매매가 넘 편하구요. 무엇보다 싼 수수료와 높은 예탁금 이용료에서 고객의 눈높이를 맞추려는 노력이 엿보입니다. 소매채권도 타사보… |
| 20 | [App Store(kr) 상상인증권 New MTS](https://apps.apple.com/kr/app/id6455837410) | 5 | 한눈에 | 타 증권어플대비 깔끔하고 좋습니다 매도 후 바로 받는 점도 너무 좋아요 |
| 21 | [App Store(kr) 상상인증권 New MTS](https://apps.apple.com/kr/app/id6455837410) | 5 | 한눈에 | 차별화가 확실히 느껴지는것 같고,,깔끔하고 편하다..??계속 써봐야겠지만 일단 첫 인상은 좋다! |
| 22 | [App Store(kr) 상상인증권 New MTS](https://apps.apple.com/kr/app/id6455837410) | 5 | 한눈에 | 직관적인 사용법과 간결한 디자인이 돋보이네요. 매도대금 바로 받기, 폰을 흔들면 높은 이자가 나오는 거 아주 좋아요. |
| 23 | [App Store(kr) 상상인증권 New MTS](https://apps.apple.com/kr/app/id6455837410) | 5 | 화면 구성 | 새로운 mts가 종목 뉴스도 있고 화면이 더 많아서 좋습니다! 채권 매매 화면도 더 편리한거 같아요! |
| 24 | [App Store(kr) 서울경제신문](https://apps.apple.com/kr/app/id1096524441) | 5 | 화면 구성, 속도 | 아이폰11 유저입니다. 서울경제신문 앱 사용 시 랭킹이나 디지털 탭에 있는 기사를 하나 보고 다시 나가서 다른 기사를 클릭하면 그냥 화면이 백지가 되어 버리면서 로딩 오류가 발생합니다. 조치 부탁합… |
| 25 | [App Store(kr) 신한 SOL증권 - 대표MTS](https://apps.apple.com/kr/app/id1168512940) | 1 | 화면 구성, 속도 | 어플 나갔다가 들어오면 로딩만 뜨고 화면 안보여요 무한 로딩만 돼요 계속 어플 없앴다가 다시 로그인해야돼서 너무 불편합니다 빨리 매수 매도도 못하고 이게 뭔가요.... |
| 26 | [App Store(kr) 신한 SOL증권 - 대표MTS](https://apps.apple.com/kr/app/id1168512940) | 3 | 화면 구성, 글자 크기 | 밤에 미장 볼때 눈뽕 죽겠어요. 배경화면 어둡게 설정 할 수 있도록 해주세요. |
| 27 | [App Store(kr) 신한 SOL증권 - 대표MTS](https://apps.apple.com/kr/app/id1168512940) | 1 | 화면 구성 | 메인화면을 맘대로 막 바꾸고 잘쓰던기능을 왜 삭제해서 여러번 터치해서 메뉴를 찾아가게 만드나 |
| 28 | [App Store(kr) 신한 SOL증권 - 대표MTS](https://apps.apple.com/kr/app/id1168512940) | 1 | 속도 | 다햇더니 다튕기고 개발 외주 다른업체에 맡기세요 개발비용이 존나아까움 |
| 29 | [App Store(kr) 신한 SOL증권 - 대표MTS](https://apps.apple.com/kr/app/id1168512940) | 1 | 화면 구성 | 앱이 이렇게 구려서야 환전 이체 불편하고 주식목록 안나오고 한번보면 다시 처음이고 고객은 불편하고 니들은 편하게 |
| 30 | [App Store(kr) 신한 SOL증권 - 대표MTS](https://apps.apple.com/kr/app/id1168512940) | 1 | 일정 | 장 열리는 시간에 한시간이나 먹통이었으면 앱을 통해서던 개별 알림톡을 보내던 경위 설명과 삭하가 있어야지 아무런 후속 조치 없이 정상화했으니 할일 다 했다는 거임? |
| 31 | [App Store(kr) 신한 SOL증권 - 대표MTS](https://apps.apple.com/kr/app/id1168512940) | 1 | 화면 구성 | 26년 9월 21일 장시작하고 최소 40분정도는 어플 먹통되서 아무것도 못했는데 제대로 사과도 없고 사고관련 기사나 이런거 묻으려는건지 협업기사 이런걸로 덮으려는 모습에 15년 넘게 써오던 주 은행… |
| 32 | [App Store(kr) 신한 SOL증권 - 대표MTS](https://apps.apple.com/kr/app/id1168512940) | 1 | 숫자 정확성 | 오늘 아침부토 계속 로그인이 안되네요? 실시간으로 대응해야 하는 주식장에서 어플이 로그인이 계속 안되면 오늘 보는 손해는 이 어플이 보전해줍니까? |
| 33 | [App Store(kr) 신한 SOL증권 - 대표MTS](https://apps.apple.com/kr/app/id1168512940) | 1 | 속도 | 거래도 못하고 로딩만 걸려 아침 치열한 시간에 거래도 못하고 힘들었네요 서버 관리 안하나요 ? |
| 34 | [App Store(kr) 신한 SOL증권 - 대표MTS](https://apps.apple.com/kr/app/id1168512940) | 1 | 속도 | 정규장 볼라니까 튕김 그후 아예안됨 진짜해도해도 너무하다.. 주식앱이럼 안되는거아닌가 익절타이밍 놓쳐서 손해보는게 뻔히 보이는데 못팔고 손가락빨고있음 |
| 35 | [App Store(kr) 신한 SOL증권 - 대표MTS](https://apps.apple.com/kr/app/id1168512940) | 1 | 숫자 정확성 | 야이 미친놈들아 실시간 돈움직여지는 어플인데 오류쳐걸리는게 말이되냐 미치ㅣㄴ놈들이 뭐하는거임 고객센터도 연락쳐안받고 |
| 36 | [App Store(kr) 신한 SOL증권 - 대표MTS](https://apps.apple.com/kr/app/id1168512940) | 1 | 화면 구성 | 저만 그런가요? 돈과 관련된 중요항 어플인데 신한꺼 사용하면 좀 빠르게 개선 안되나요? 오늘 따라 더 화면이 완전 안넘어가네요 |
| 37 | [App Store(kr) 업비트 - 국가대표 디지털 자산 거래소](https://apps.apple.com/kr/app/id1256371195) | 1 | 광고, 일정, 화면 구성 | 어느날부터 광고알림 개같이 많이오는데 아무리 찾아도 끄는 곳은 없고 흔한 사이트맵이나 메뉴검색기능도 없는 양아치어플 그냥 삭제함 ㅅㄱ |
| 38 | [App Store(kr) 업비트 - 국가대표 디지털 자산 거래소](https://apps.apple.com/kr/app/id1256371195) | 1 | 광고, 일정 | 광고 알림을 껐는데도 불구하고 계속해서 옴. 앱푸쉬메시지에 적혀있다시피 거부할수 있는 알림임. 고객센터에 재차 문의남겼지만 반복적인 답변뿐. 근래 앱푸쉬 광고가 많아 알림을 껐음에도 불구하고 오는 … |
| 39 | [App Store(kr) 업비트 - 국가대표 디지털 자산 거래소](https://apps.apple.com/kr/app/id1256371195) | 1 | 한눈에, 화면 구성 | 기존에 있던 빠르고 간편한 모바일 앱은 어디가고 이제는 매수매도창에 보유자산 조차 한눈에 파악하기 힘들 정도의 조잡한 앱이 되버렸을까 도대체 사용자가 얼마나 눈이 어둡고 글을 읽기 힘들기에 매수확인… |
| 40 | [App Store(kr) 업비트 - 국가대표 디지털 자산 거래소](https://apps.apple.com/kr/app/id1256371195) | 2 | 화면 구성, 속도 | 위젯 기능 좀 더 넣어주세요. 요즘음 예전에 있던 평가손익 보기도 안되고 오직 종목하나 시세 보기만 가능한데 너무 불편합니다. 게다가 자동 새로고침 시간 설정기능이나 그게 안되면 수동으로라도 새로고… |
| 41 | [App Store(kr) 업비트 - 국가대표 디지털 자산 거래소](https://apps.apple.com/kr/app/id1256371195) | 1 | 화면 구성 | 아버지가 집안 재산을 업비트에 중독되어 다 말아먹고 있는데 말리지도 못합니다. 65살 이상은 어떤 교육을 받아야 할 수 있게해야하는거아닙니까? 어플에 지금까지 넣은 돈, 지금까지 손실본 돈 큰 화면… |
| 42 | [App Store(kr) 업비트 - 국가대표 디지털 자산 거래소](https://apps.apple.com/kr/app/id1256371195) | 1 | 화면 구성 | 새로운 매수가 들어오고 매도매수할때 전에는없던 렉이 미묘하게 있고 폰트도 안맞아서 화면이 다안나옵니다 전으로 돌려주세요 제발 |
| 43 | [App Store(kr) 업비트 - 국가대표 디지털 자산 거래소](https://apps.apple.com/kr/app/id1256371195) | 1 | 화면 구성 | 출금수수로 건당 1000원입니다. 소액 하실분은 참고하세요 ㅉ |
| 44 | [App Store(kr) 업비트 - 국가대표 디지털 자산 거래소](https://apps.apple.com/kr/app/id1256371195) | 2 | 화면 구성 | 업비트가 자랑하던 단순한 주문창을 경쟁사인 빗썸보다도 불편하게 만듬 |
| 45 | [App Store(kr) 업비트 - 국가대표 디지털 자산 거래소](https://apps.apple.com/kr/app/id1256371195) | 1 | 숫자 정확성 | 홈탭의 실시간 평가손익과 투자내역 탭의 평가손익이 실시간 업데이트기 안되고 괴리문제가 생깁니다. 1분 1초에 투자가 이뤄지는 코인거래소가 이렇게 운용하는게 맞나요? 참고로 아이폰 유저입니다. 빠른 … |
| 46 | [App Store(kr) 업비트 - 국가대표 디지털 자산 거래소](https://apps.apple.com/kr/app/id1256371195) | 3 | 화면 구성 | 안드로이드 보다 불편 합니다. . 코인원은 그나마 좋은듯. . |
| 47 | [App Store(kr) 업비트 - 국가대표 디지털 자산 거래소](https://apps.apple.com/kr/app/id1256371195) | 3 | 속도 | 해외에서 잘 사용하고 있었는데 갑자기 앱이 튕겨서 들어가지질 않네요 왜 그런가요 |
| 48 | [App Store(kr) 업비트 - 국가대표 디지털 자산 거래소](https://apps.apple.com/kr/app/id1256371195) | 1 | 일정 | 얘네 돈 없어서 무지성 상장시키더니 하루종일 뭐 상장한다 뭐 상폐한다 이딴 알림만 죽어라 보냄 개짜증나네 그러니가 니들이 빗썸에 안되고 금감원에 개털리는거임 더망해야함 얘넨 |
| 49 | [App Store(kr) 주식](https://apps.apple.com/kr/app/id1069512882) | 1 | 숫자 정확성, 화면 구성 | 똑같은 회사 이름이 많아서 찾기 힘들고,미국 주식이라서 정확한 것을 알수없어요 |
| 50 | [App Store(kr) 주식](https://apps.apple.com/kr/app/id1069512882) | 2 | 숫자 정확성 | 실시간으로 변동을 확인 못하는거 까지는 괜찮은데 4시간이 지나도 모든 주식의 차트가 그대로여서 당황한적이 한두번이 아닙니다 |
| 51 | [App Store(kr) 주식](https://apps.apple.com/kr/app/id1069512882) | 5 | 한눈에 | 점점 오르는게 잘 보임 차트를 깔끔히 표현해준것이 맘에듬 |
| 52 | [App Store(kr) 주식](https://apps.apple.com/kr/app/id1069512882) | 5 | 숫자 정확성 | 웬만한 주식들은 다 나와 있어서좋은데 실시간 반영도 만들어주시면 감사하겠습니다🫠 |
| 53 | [App Store(kr) 주식](https://apps.apple.com/kr/app/id1069512882) | 3 | 숫자 정확성 | 실시간성이 떨어지고 주식 동향파학이 어려움. 일부 주식이 옛날 주식으로 현시됨 등 |
| 54 | [App Store(kr) 주식](https://apps.apple.com/kr/app/id1069512882) | 3 | 숫자 정확성 | 주가변영속도 지연으러 실시간 확인하기는 효용이 없음 |
| 55 | [App Store(kr) 키움증권 영웅문S#(NEW)](https://apps.apple.com/kr/app/id1570370057) | 4 | 숫자 정확성, 화면 구성 | 해외 주문에서는 한쪽으로 챠트를 볼 수 있어서 주문할 때 보면서 하는데, 국내 주문페이지에서는 실시간으로 챠트를 볼 수 없어 불편합니다 . 개선 부탁드려요. ~ |
| 56 | [App Store(kr) 키움증권 영웅문S#(NEW)](https://apps.apple.com/kr/app/id1570370057) | 1 | 속도 | 15프맥에서 이따구로 쳐튕기게만들거면 일때려쳐라 |
| 57 | [App Store(kr) 키움증권 영웅문S#(NEW)](https://apps.apple.com/kr/app/id1570370057) | 1 | 화면 구성 | 사용자를 위한 ui ux는 아닌듯. 증권사 옮기고 싶을 정도로 앱 별로에요 |
| 58 | [App Store(kr) 키움증권 영웅문S#(NEW)](https://apps.apple.com/kr/app/id1570370057) | 1 | 화면 구성 | 아 진짜.. 계산기 너무 보기 불편하고 가격도 임의로 입력 못해서 자꾸 실제 계산기로 두드리게 되잖아요… 진보는 못할망정 역행은 말아야지ㅡㅡ |
| 59 | [App Store(kr) 키움증권 영웅문S#(NEW)](https://apps.apple.com/kr/app/id1570370057) | 3 | 한눈에 | 아니, 뭐 거래를 좀 할려고 하면은 갑자기 꺼지고 계속 버퍼링 되고 이래서 손실은 게 얼마인 줄 아세요??????? ㅠㅠ 그리고 작동 법도 좀 손쉽게 좀 해주지 이것저것 이것저것 복잡하게고등학생 주… |
| 60 | [App Store(kr) 키움증권 영웅문S#(NEW)](https://apps.apple.com/kr/app/id1570370057) | 1 | 화면 구성 | 진짜 개ㅐㅐㅐ불편하네 계좌하나 만드는데 뭐 어떻게해야 완료가 되는지도 모르겠고 이렇게 헷갈리고 불편한 UX는 처음임 걍 삭제함 ㅅㄱ |
| 61 | [App Store(kr) 키움증권 영웅문S#(NEW)](https://apps.apple.com/kr/app/id1570370057) | 5 | 화면 구성 | Ai를 활용하는 건가? 인도 하고 치니 주식부터 펀드까지 한번에 검색 되네요. ㅎ |
| 62 | [App Store(kr) 키움증권 영웅문S#(NEW)](https://apps.apple.com/kr/app/id1570370057) | 1 | 화면 구성 | 전처럼 종목과 ETF 계산기 만들어 주세요. 다른 모든 증권사앱들은 종목에서 쉽게 계산할수있는데 이젠 화면도 바뀌고 ETF 계산기는 아예 없으니 진짜 다른 앱들도 보고 배워요 |
| 63 | [App Store(kr) 키움증권 영웅문S#(NEW)](https://apps.apple.com/kr/app/id1570370057) | 2 | 화면 구성 | 전에는 물타기 계산하기 좋았는데, 지금은 현금 잔액만큼만 계산할수있어 불편하네요 |
| 64 | [App Store(kr) 키움증권 영웅문S#(NEW)](https://apps.apple.com/kr/app/id1570370057) | 5 | 화면 구성 | 타 증권사 앱도 같이 사용하고 있는데 키움증권 앱이 가장 찾기쉽고 사용이 편한 시스템이네요. |
| 65 | [App Store(kr) 키움증권 영웅문S#(NEW)](https://apps.apple.com/kr/app/id1570370057) | 1 | 화면 구성 | 고객센터도 안 만들어두냐 진짜... 계좌가 한 두개도 아니고 비밀번호 바꾸려면 인증 심사 하나씩 통과할때까지 대기하고 장기 미접속이면 해제하는 화면으로 안내하던지 고객센터로 안내하던지 어떤 메뉴를 … |
| 66 | [App Store(kr) Investing.com: 주가차트 & 금융뉴스 제공](https://apps.apple.com/kr/app/id909998122) | 1 | 광고, 화면 구성, 유료 벽 | 테스트로 1년인지 2년짜리인지 가장 비싼 것 아랫단계로 결제해봤는데 화면 구성도 형편없고, 뭐가 유료결제회원용인지 알 수 없을 정도로 구독한 효과가 뭔지 알수 없음. 무료 사용과 유사한 체험을 하다… |
| 67 | [App Store(kr) Investing.com: 주가차트 & 금융뉴스 제공](https://apps.apple.com/kr/app/id909998122) | 5 | 숫자 정확성, 화면 구성, 속도 | 차트 크게 자세하게 보려고 누르면 열에 아홉번이 실패 합니다 그냥 검은 화면에서 멈춰요… |
| 68 | [App Store(kr) Investing.com: 주가차트 & 금융뉴스 제공](https://apps.apple.com/kr/app/id909998122) | 1 | 광고, 속도 | Waiting to skip the ad on the loading page is the most terrible experience in my life. They clearly have no id… |
| 69 | [App Store(kr) Investing.com: 주가차트 & 금융뉴스 제공](https://apps.apple.com/kr/app/id909998122) | 1 | 광고, 유료 벽 | 구독취소하고싶은데 또 구독해지하는거는 못하게 더럽게 꼬아놓음 양아치 |
| 70 | [App Store(kr) Investing.com: 주가차트 & 금융뉴스 제공](https://apps.apple.com/kr/app/id909998122) | 1 | 광고, 화면 구성 | 광고가 안닫아져서 앱을 못들어갑니다 수정좀 ㅡㅡ |
| 71 | [App Store(kr) Investing.com: 주가차트 & 금융뉴스 제공](https://apps.apple.com/kr/app/id909998122) | 1 | 유료 벽 | 말도 못알아듣는 허접 쓰레기같은 ai붙여놓고 구독자를 테스트용으로 사용하는 것 같음. 추천 목록은 안보는게 나았음. |
| 72 | [App Store(kr) Investing.com: 주가차트 & 금융뉴스 제공](https://apps.apple.com/kr/app/id909998122) | 4 | 한눈에 | 전세계 경제를 한눈에 파악할 수 있는 경제 종합판이라고 할 수 있다 |
| 73 | [App Store(kr) Investing.com: 주가차트 & 금융뉴스 제공](https://apps.apple.com/kr/app/id909998122) | 1 | 화면 구성 | 차트 확대 해서 보기하면 아무화면도 안보여요. 아이폰인데 몇달전부터 그러네요 |
| 74 | [App Store(kr) Investing.com: 주가차트 & 금융뉴스 제공](https://apps.apple.com/kr/app/id909998122) | 1 | 유료 벽 | 프로구독했는데 베네핏이 없네요 정보도 별로 없고요 |
| 75 | [App Store(kr) Investing.com: 주가차트 & 금융뉴스 제공](https://apps.apple.com/kr/app/id909998122) | 1 | 광고 | 광고 떠서 60초넘게 있어도 안 사라져서 못 들어가요 |
| 76 | [App Store(kr) Investing.com: 주가차트 & 금융뉴스 제공](https://apps.apple.com/kr/app/id909998122) | 1 | 화면 구성 | 어플 하단에서 스크롤 업 하면 볼 수 있던 최근 조회 목록은 어디로 간건가요? 갑자기 안보이고 사용할 수 없어서 너무 불편합니다 |
| 77 | [App Store(kr) Investing.com: 주가차트 & 금융뉴스 제공](https://apps.apple.com/kr/app/id909998122) | 5 | 유료 벽 | 과거에 유료사용경험있어 재사용하려 왔는데 흠… 암튼 취소해주세요 |
| 78 | [App Store(kr) KB M-able - KB증권의 대표 MTS](https://apps.apple.com/kr/app/id350742701) | 1 | 한눈에, 일정, 화면 구성, 출처 | 말 그대로입니다. 사용하기 너무 불편해요. 연금계좌 사용하는데요. 계좌 내에서 종복별로 수익률, 평단, 금일 몇프로 올랐는지 등등을 계좌 열면 모든게 한눈에 보이게 만들어야지. 하나하나 종목 눌러가… |
| 79 | [App Store(kr) KB M-able - KB증권의 대표 MTS](https://apps.apple.com/kr/app/id350742701) | 1 | 숫자 정확성, 화면 구성, 속도 | 애프터장에서 계속 급변중인데 왜 총사산현황 화면에서는 전일 종가에 멈춰서 사람을 혼돈드럽게 하는지… 이거 빨리 개선해 주세요 |
| 80 | [App Store(kr) KB M-able - KB증권의 대표 MTS](https://apps.apple.com/kr/app/id350742701) | 1 | 광고, 화면 구성, 글자 크기 | 국민은행 써서 어쩔수 없이 이 증권 사용하지만 이렇게까지 구린 앱은 첨봄 ㅋㅋ 비번오류날시 다시 입력하라는 팝업도 제대로 안뜨고 다른 증권사 어플에 비해 ui도 가독성 없음 테스트 안하고 배포함 ?… |
| 81 | [App Store(kr) KB M-able - KB증권의 대표 MTS](https://apps.apple.com/kr/app/id350742701) | 1 | 숫자 정확성, 글자 크기 | 사진 숫자나 글씨도 정확히 인식 못하면서 얼굴 인식은 어떻게 할까요 너무 방정맞아요 |
| 82 | [App Store(kr) KB M-able - KB증권의 대표 MTS](https://apps.apple.com/kr/app/id350742701) | 1 | 광고, 화면 구성 | 수수료 내는데 광고까지 봐야하나요? 자산평가 화면에 연금관리 광고 박아두는 앱은 kb가 유일할듯 |
| 83 | [App Store(kr) KB M-able - KB증권의 대표 MTS](https://apps.apple.com/kr/app/id350742701) | 1 | 속도 | 열리지 않는 오류때문에 화가 자꾸남 왤케 안 열리고 느리고 |
| 84 | [App Store(kr) KB M-able - KB증권의 대표 MTS](https://apps.apple.com/kr/app/id350742701) | 1 | 속도 | 아이폰에서 앱이 진짜 불안정합니다 앱실행이 안되고 그냥 튕길때도있어요 |
| 85 | [App Store(kr) KB M-able - KB증권의 대표 MTS](https://apps.apple.com/kr/app/id350742701) | 1 | 속도 | 계속 업데이트하라고 하면서 접속도 안되요 근데 업데이트할게 없는데 뭐죠 |
| 86 | [App Store(kr) KB M-able - KB증권의 대표 MTS](https://apps.apple.com/kr/app/id350742701) | 3 | 화면 구성 | 배당 월별로 연도별로 대부분 증권사에서 확인 가능한데, KB만 권리내역 일자별로 확인되서 너무 불편해요. 개선해줬으면 좋겠어욬 |
| 87 | [App Store(kr) KB M-able - KB증권의 대표 MTS](https://apps.apple.com/kr/app/id350742701) | 1 | 화면 구성 | 사용사가 너무 쓰기 불편하네요. 타사거 베껴와요. |
| 88 | [App Store(kr) KB M-able - KB증권의 대표 MTS](https://apps.apple.com/kr/app/id350742701) | 1 | 화면 구성 | 다시는 KB증권 절대 가입하지 않겠습니다. 여러 증권사 앱을 써봤는데 가장 불편하고 고객센터에서도 할 수 있는게 없고 무조건 지점 방문하라는 회사. |
| 89 | [App Store(kr) KB M-able - KB증권의 대표 MTS](https://apps.apple.com/kr/app/id350742701) | 1 | 속도 | 전자서명 하라고 해서 했는데 무한 로딩… 계좌를 확인하고 싶어도 못하고. 이렇게 돈관련된 앱인데, 너무 대충만들고, 에러 투성이고, 고객문의 하고 싶어도 전자서명 하라고 하고, 했는데 무한 로딩에.… |
| 90 | [App Store(us) Alinea: Automated Investing](https://apps.apple.com/us/app/id1554623825) | 2 | 숫자 정확성, 일정 | Horrible customer service, glitchy system, take 3-5 days to clear a deposit, they might not withdraw on the sc… |
| 91 | [App Store(us) Alinea: Automated Investing](https://apps.apple.com/us/app/id1554623825) | 1 | 한눈에, 유료 벽 | Only a one week free trial, not enough time to see any results and whether or not it works. The subscription o… |
| 92 | [App Store(us) Alinea: Automated Investing](https://apps.apple.com/us/app/id1554623825) | 1 | 광고, 유료 벽 | Hidden monthly fees and paid actors for advertising. Even if you made anything the monthly maintenance fee the… |
| 93 | [App Store(us) Alinea: Automated Investing](https://apps.apple.com/us/app/id1554623825) | 4 | 화면 구성 | I was having a really hard time getting my bank info to connect on plaid. They finally helped me. That aside, … |
| 94 | [App Store(us) Alinea: Automated Investing](https://apps.apple.com/us/app/id1554623825) | 1 | 유료 벽 | Customer service is little than none, you hear answers from an AI bot that will just resend the same answer in… |
| 95 | [App Store(us) Alinea: Automated Investing](https://apps.apple.com/us/app/id1554623825) | 1 | 광고 | Negative - when you try to sign up it wants a monthly fee or annual Fee |
| 96 | [App Store(us) Alinea: Automated Investing](https://apps.apple.com/us/app/id1554623825) | 1 | 유료 벽 | Takes forever to get someone to answer, if you cancel your subscription they still charge you $5… scam company… |
| 97 | [App Store(us) Alinea: Automated Investing](https://apps.apple.com/us/app/id1554623825) | 1 | 출처 | Says invalid phone number when trying to sign up. Had the number my whole adult life, not sure I’d trust money… |
| 98 | [App Store(us) Alinea: Automated Investing](https://apps.apple.com/us/app/id1554623825) | 1 | 숫자 정확성 | Fun delay on getting your finances available to initiate withdrawal to bank. Not actually running ai trades. I… |
| 99 | [App Store(us) Alinea: Automated Investing](https://apps.apple.com/us/app/id1554623825) | 3 | 화면 구성 | Please change it back. Otherwise, great app. 🤍 |
| 100 | [App Store(us) Alinea: Automated Investing](https://apps.apple.com/us/app/id1554623825) | 2 | 숫자 정확성 | This app will not allow me to have my money, I have proven my identity and now they are asking for a bank stat… |
| 101 | [App Store(us) Alinea: Automated Investing](https://apps.apple.com/us/app/id1554623825) | 4 | 화면 구성 | I love this app and I’ve learned so much about investing and now feel very knowledgeable about stocks and trad… |
| 102 | [App Store(us) Barron’s - Investing Insights](https://apps.apple.com/us/app/id409882593) | 2 | 광고, 유료 벽, 속도, 출처 | The app is borderline unusable due to the incredibly obtrusive ads and video ads. The main content jumps aroun… |
| 103 | [App Store(us) Barron’s - Investing Insights](https://apps.apple.com/us/app/id409882593) | 1 | 광고, 유료 벽, 출처 | 2 Big Issues IMHO… 1) getting anything but the daily blast of tidbit financial news requires tedious digging t… |
| 104 | [App Store(us) Barron’s - Investing Insights](https://apps.apple.com/us/app/id409882593) | 1 | 유료 벽, 속도 | Constantly trying to sell wsj subscriptions But charges long time loyal subscribers the most and Yet rewards n… |
| 105 | [App Store(us) Barron’s - Investing Insights](https://apps.apple.com/us/app/id409882593) | 1 | 일정, 유료 벽 | The app displays notifications on my phone Home Screen. When I click on these, it takes me to the browser (Saf… |
| 106 | [App Store(us) Barron’s - Investing Insights](https://apps.apple.com/us/app/id409882593) | 1 | 숫자 정확성, 속도 | The app keeps crashing after opening and when refreshing content. Same issue on both of my iPads. Uninstalled … |
| 107 | [App Store(us) Barron’s - Investing Insights](https://apps.apple.com/us/app/id409882593) | 2 | 글자 크기 | Why is there no dark mode for for the Barron’s app on iPad and iPhone? Dark mode is offered in the WSJ app. |
| 108 | [App Store(us) Barron’s - Investing Insights](https://apps.apple.com/us/app/id409882593) | 2 | 글자 크기 | can you please add dark mode function |
| 109 | [App Store(us) Barron’s - Investing Insights](https://apps.apple.com/us/app/id409882593) | 1 | 속도 | App crashes within 10 seconds of opening it. Prior to this the app was good but not this version of the app. |
| 110 | [App Store(us) Barron’s - Investing Insights](https://apps.apple.com/us/app/id409882593) | 1 | 속도 | I figured a company this large would be able to stabilize the app, but it crashes on my iPad constantly, altho… |
| 111 | [App Store(us) Barron’s - Investing Insights](https://apps.apple.com/us/app/id409882593) | 1 | 속도 | Please fix the performance of this app. Every time I open it now, my entire phone freezes for 30 seconds or mo… |
| 112 | [App Store(us) Barron’s - Investing Insights](https://apps.apple.com/us/app/id409882593) | 4 | 글자 크기 | In general, I enjoy using this app to read and listen through the financial analyses, which are good content. … |
| 113 | [App Store(us) Barron’s - Investing Insights](https://apps.apple.com/us/app/id409882593) | 1 | 유료 벽 | I cancelled my subscription. Confirmed I would not be charged again as I cancelled before the subscription exp… |
| 114 | [App Store(us) CNBC: Stock Market & Business](https://apps.apple.com/us/app/id398018310) | 2 | 숫자 정확성, 일정, 속도 | The content is great, but I’m writing about the app. After reading part of an article, the page will refresh. … |
| 115 | [App Store(us) CNBC: Stock Market & Business](https://apps.apple.com/us/app/id398018310) | 1 | 숫자 정확성, 유료 벽, 출처 | Every time I click on an article or new item, it just keeps trying to refresh the screen for it seems like for… |
| 116 | [App Store(us) CNBC: Stock Market & Business](https://apps.apple.com/us/app/id398018310) | 1 | 편향, 일정 | The consistency of providing alerts on some of the things and missing out others seems either biased or just n… |
| 117 | [App Store(us) CNBC: Stock Market & Business](https://apps.apple.com/us/app/id398018310) | 3 | 한눈에, 출처 | To be clear, I like the CNBC app and it does what it’s supposed to do (i.e., reliable video streams, no servic… |
| 118 | [App Store(us) CNBC: Stock Market & Business](https://apps.apple.com/us/app/id398018310) | 4 | 광고, 한눈에 | There is a GAP (missing 7th News Story), when looking at News Sections screen (on your Fav Section Summary, th… |
| 119 | [App Store(us) CNBC: Stock Market & Business](https://apps.apple.com/us/app/id398018310) | 1 | 한눈에, 속도 | After hours and on the weekend some tickers slow to load and may only give you a few chart timeframes. Friday … |
| 120 | [App Store(us) CNBC: Stock Market & Business](https://apps.apple.com/us/app/id398018310) | 1 | 유료 벽, 속도 | Hot steaming garbage for $300 a year. Waste of time and money. Crashes constantly. Unusable. Useless. Absolute… |
| 121 | [App Store(us) CNBC: Stock Market & Business](https://apps.apple.com/us/app/id398018310) | 1 | 화면 구성, 속도 | Signed up yesterday. Of course paid but no Live stream contacted customer service multiple times. Eventually g… |
| 122 | [App Store(us) CNBC: Stock Market & Business](https://apps.apple.com/us/app/id398018310) | 1 | 광고, 유료 벽 | This app leads you to believe on the cover, if you subscribe, you get to watch live tv. It’s not the mainstrea… |
| 123 | [App Store(us) CNBC: Stock Market & Business](https://apps.apple.com/us/app/id398018310) | 1 | 광고, 속도 | Until they fix the app so it will work with a pi-hole DNS ad blocker, I can’t use it. When I try to click into… |
| 124 | [App Store(us) CNBC: Stock Market & Business](https://apps.apple.com/us/app/id398018310) | 3 | 광고, 유료 벽 | Apart from technical issues like extended buffering and the need often to close and restart, CNBC limits most … |
| 125 | [App Store(us) CNBC: Stock Market & Business](https://apps.apple.com/us/app/id398018310) | 3 | 숫자 정확성, 편향 | Steve Less-man’s Political bias is Disgusting! And a real dis-service to your viewers. Still wrong on tariffs,… |
| 126 | [App Store(us) Crypto.com: Trade Every Market](https://apps.apple.com/us/app/id1262148500) | 1 | 속도 | Yall said I get 5 free packs and yall only gave me one pack and the app keep crashing fix this garbage for rea… |
| 127 | [App Store(us) Crypto.com: Trade Every Market](https://apps.apple.com/us/app/id1262148500) | 1 | 속도 | Please fix this app it is now crashing after latest update. |
| 128 | [App Store(us) Crypto.com: Trade Every Market](https://apps.apple.com/us/app/id1262148500) | 4 | 화면 구성 | The app itself is very easy to use, has a great UI and is very aesthetic. But I open up the app every 3-4 days… |
| 129 | [App Store(us) Crypto.com: Trade Every Market](https://apps.apple.com/us/app/id1262148500) | 1 | 속도 | App crashes every time I open it after the latest update. I can’t believe I’m the only one with this issue sin… |
| 130 | [App Store(us) Crypto.com: Trade Every Market](https://apps.apple.com/us/app/id1262148500) | 1 | 속도 | Well, my previous review still applies but my main issue now is that for 2 updates, it now immediately crashes… |
| 131 | [App Store(us) Crypto.com: Trade Every Market](https://apps.apple.com/us/app/id1262148500) | 5 | 출처 | Has been a reliable app for years |
| 132 | [App Store(us) Crypto.com: Trade Every Market](https://apps.apple.com/us/app/id1262148500) | 1 | 출처 | Hi so this platform is actually horrible. Despite the ratings customer service is just scripted and obviously … |
| 133 | [App Store(us) Crypto.com: Trade Every Market](https://apps.apple.com/us/app/id1262148500) | 5 | 한눈에 | Once your verified the transaction are quick and simple. |
| 134 | [App Store(us) Crypto.com: Trade Every Market](https://apps.apple.com/us/app/id1262148500) | 1 | 출처 | I just tried to log in on my app and it forced an update first…cool…. After update I go to the app and it auto… |
| 135 | [App Store(us) Crypto.com: Trade Every Market](https://apps.apple.com/us/app/id1262148500) | 5 | 출처 | Been using this d App since the COVID outbreak. I have learned so much from using this app. A trusted and u |
| 136 | [App Store(us) Crypto.com: Trade Every Market](https://apps.apple.com/us/app/id1262148500) | 2 | 속도 | Crypto.com was a fast and slick app just a few years ago. They’ve added more and more pop ups that distract an… |
| 137 | [App Store(us) etoro: Trade & Invest](https://apps.apple.com/us/app/id674984916) | 5 | 한눈에, 화면 구성 | Very clean interface with valuable features |
| 138 | [App Store(us) etoro: Trade & Invest](https://apps.apple.com/us/app/id674984916) | 1 | 광고, 한눈에 | The only reason I downloaded joined and transferred money to this app was for the copy trader functionality wh… |
| 139 | [App Store(us) etoro: Trade & Invest](https://apps.apple.com/us/app/id674984916) | 3 | 화면 구성, 출처 | I downloaded because I liked the idea of automated copy trading. However the app is extremely buggy and UI Is … |
| 140 | [App Store(us) etoro: Trade & Invest](https://apps.apple.com/us/app/id674984916) | 1 | 광고 | First the app always tells me it has no connection and I have to reset it several times for it to work. Then a… |
| 141 | [App Store(us) etoro: Trade & Invest](https://apps.apple.com/us/app/id674984916) | 1 | 일정 | Cant even make any limit order or stop loss order because the app is that limited. I have to set an alert and … |
| 142 | [App Store(us) Firstrade: Invest & Trade](https://apps.apple.com/us/app/id405325225) | 1 | 한눈에, 편향 | As if the legal threat wasn’t enough, Firstrade then continues with more nonsensical threats. They claim that … |
| 143 | [App Store(us) Firstrade: Invest & Trade](https://apps.apple.com/us/app/id405325225) | 5 | 숫자 정확성, 출처 | I've been using Firstrade for years, and the addition of FirstradeGPT has truly elevated my experience. This A… |
| 144 | [App Store(us) Firstrade: Invest & Trade](https://apps.apple.com/us/app/id405325225) | 5 | 화면 구성 | Firstrade is one of the best investing apps in the market. It’s really fast and lightweight compared any other… |
| 145 | [App Store(us) Firstrade: Invest & Trade](https://apps.apple.com/us/app/id405325225) | 1 | 속도 | I used to really like this app but now it has gone down the drain horribly!! They now require 100 shares minim… |
| 146 | [App Store(us) Firstrade: Invest & Trade](https://apps.apple.com/us/app/id405325225) | 5 | 한눈에 | Got surprised by the new feature! The webpage looks nice! The graph is easy to read as well. |
| 147 | [App Store(us) Firstrade: Invest & Trade](https://apps.apple.com/us/app/id405325225) | 5 | 한눈에 | I left Vanguard but left nothing; I left Fidelity but left nothing. I wish Firstrade do anything as simple as … |
| 148 | [App Store(us) Firstrade: Invest & Trade](https://apps.apple.com/us/app/id405325225) | 1 | 숫자 정확성 | They receive your incoming wire same day but everytime you try to withdraw your money via wire they take over … |
| 149 | [App Store(us) Firstrade: Invest & Trade](https://apps.apple.com/us/app/id405325225) | 5 | 한눈에 | Simple and great so far, awesome product |
| 150 | [App Store(us) Firstrade: Invest & Trade](https://apps.apple.com/us/app/id405325225) | 1 | 출처 | They stold money out of my account so that being said they cannot be trusted |
| 151 | [App Store(us) Firstrade: Invest & Trade](https://apps.apple.com/us/app/id405325225) | 1 | 숫자 정확성 | ly been around a year or 2. If you’re in options, trader or a quick in and out trader don’t even waste your ti… |
| 152 | [App Store(us) Firstrade: Invest & Trade](https://apps.apple.com/us/app/id405325225) | 5 | 출처 | Boring app design! However that’s what makes it great, you don’t have to think and it WORKS when I need it the… |
| 153 | [App Store(us) Investor's Business Daily](https://apps.apple.com/us/app/id1132274579) | 1 | 광고, 유료 벽, 속도 | The subscription ad would pop up first. After I closed the Ad, the info won’t upload or it kept saying Loading… |
| 154 | [App Store(us) Investor's Business Daily](https://apps.apple.com/us/app/id1132274579) | 1 | 광고, 유료 벽 | Open a message link and you may end up somewhere else. Annoying ads just keep popping up while you’re reading … |
| 155 | [App Store(us) Investor's Business Daily](https://apps.apple.com/us/app/id1132274579) | 1 | 숫자 정확성, 화면 구성 | IPAD. The old version had lots of issues. The new version is worse. My lists fail to display until I restart t… |
| 156 | [App Store(us) Investor's Business Daily](https://apps.apple.com/us/app/id1132274579) | 1 | 광고, 유료 벽 | Great content, dreadful user experience. IBD, paid subscription, still forces ads down your through on virtual… |
| 157 | [App Store(us) Investor's Business Daily](https://apps.apple.com/us/app/id1132274579) | 1 | 유료 벽, 속도 | The app does not work properly. I have a monthly subscription, but it tells me I need to subscribe so I hit th… |
| 158 | [App Store(us) Investor's Business Daily](https://apps.apple.com/us/app/id1132274579) | 4 | 일정, 글자 크기 | I know you added dark mode for text, but please also add option to allow chart backgrounds to be dark. Also fi… |
| 159 | [App Store(us) Investor's Business Daily](https://apps.apple.com/us/app/id1132274579) | 1 | 유료 벽, 속도 | On iPhone 17 Pro Max this app get stuck at loading page. It first shows the add to subscribe for yearly subscr… |
| 160 | [App Store(us) Investor's Business Daily](https://apps.apple.com/us/app/id1132274579) | 5 | 일정, 유료 벽 | As someone who had very lil trading skill this website has so improved my earnings and excitement i love this … |
| 161 | [App Store(us) Investor's Business Daily](https://apps.apple.com/us/app/id1132274579) | 1 | 유료 벽 | Be very wary, once you’re subscribed, you will have to terminate your payment method before you can cancel you… |
| 162 | [App Store(us) Investor's Business Daily](https://apps.apple.com/us/app/id1132274579) | 1 | 화면 구성 | "Market" button generates constant pop up "The biggest market surge ever". I signed out, and deleted and re-ad… |
| 163 | [App Store(us) Investor's Business Daily](https://apps.apple.com/us/app/id1132274579) | 1 | 유료 벽 | My Lists have been missing for 2 weeks. Cust Service says they’re working on it but no restoration in sight. T… |
| 164 | [App Store(us) Investor's Business Daily](https://apps.apple.com/us/app/id1132274579) | 2 | 유료 벽 | Ibd updated their App and deleted my 4 lists. Very frustrating. Had to re enter ones I could recall. Rest are … |
| 165 | [App Store(us) Reuters - Breaking World News](https://apps.apple.com/us/app/id602660809) | 1 | 광고, 한눈에, 편향, 유료 벽, 출처 | Wish there was an ad-free subscription option. Ads and subscription feels gross, like contaminants in your new… |
| 166 | [App Store(us) Reuters - Breaking World News](https://apps.apple.com/us/app/id602660809) | 5 | 한눈에, 숫자 정확성, 편향, 출처 | After much research,I chose Reuters as one of my few news sources! Simply, Reuters news is thorough, factual, … |
| 167 | [App Store(us) Reuters - Breaking World News](https://apps.apple.com/us/app/id602660809) | 5 | 광고, 편향, 화면 구성, 출처 | It’s hard to find fact based reporting these days without extra commentary and political coloring. Reuters pro… |
| 168 | [App Store(us) Reuters - Breaking World News](https://apps.apple.com/us/app/id602660809) | 5 | 한눈에, 화면 구성, 출처 | Reuters is the news source I go to first every day. I like the streamlined uncluttered format. Its occasional … |
| 169 | [App Store(us) Reuters - Breaking World News](https://apps.apple.com/us/app/id602660809) | 1 | 광고, 유료 벽, 출처 | Very disappointed that they have now put access to all new stories behind a pay wall. One of the few orgs I tr… |
| 170 | [App Store(us) Reuters - Breaking World News](https://apps.apple.com/us/app/id602660809) | 1 | 편향, 유료 벽, 출처 | Unfortunately a lot of recent articles are extremely biased and language expresses writers subjectives opinion… |
| 171 | [App Store(us) Reuters - Breaking World News](https://apps.apple.com/us/app/id602660809) | 1 | 숫자 정확성, 편향, 출처 | Reuters still sells itself as the wire that does not take a side. Its Trust Principles promise independence an… |
| 172 | [App Store(us) Reuters - Breaking World News](https://apps.apple.com/us/app/id602660809) | 5 | 숫자 정확성, 일정, 화면 구성 | The features in the app have really brought the awesome Reuters content to the next level. Variable Length Vid… |
| 173 | [App Store(us) Reuters - Breaking World News](https://apps.apple.com/us/app/id602660809) | 4 | 광고, 한눈에, 화면 구성 | They provide great news. But the web browser version is totally bloated with ads. Crazy. Unusable website on a… |
| 174 | [App Store(us) Reuters - Breaking World News](https://apps.apple.com/us/app/id602660809) | 5 | 편향, 출처 | In my opinion, Reuters is at the top! Trustworthy & honest reporting . Keep up the goodwork! |
| 175 | [App Store(us) Reuters - Breaking World News](https://apps.apple.com/us/app/id602660809) | 5 | 한눈에, 출처 | Straight, to the point news. |
| 176 | [App Store(us) Reuters - Breaking World News](https://apps.apple.com/us/app/id602660809) | 5 | 편향, 출처 | I love news devoid of opinion that deals with the facts. I trust Reuters |
| 177 | [App Store(us) Seeking Alpha: News & Analysis](https://apps.apple.com/us/app/id552799694) | 3 | 숫자 정확성, 일정, 유료 벽, 속도 | Update: later updates have improved performance. Now my major issue with the app is that it doesn’t provide up… |
| 178 | [App Store(us) Seeking Alpha: News & Analysis](https://apps.apple.com/us/app/id552799694) | 5 | 편향, 화면 구성, 출처 | I absolutely love the Seeking Alpha app! It’s incredibly informative and has become my go-to platform for in-d… |
| 179 | [App Store(us) Seeking Alpha: News & Analysis](https://apps.apple.com/us/app/id552799694) | 2 | 편향, 유료 벽 | I’ve used Seeking Alpha for years and I have enjoyed its function and use without having to pay for premium wh… |
| 180 | [App Store(us) Seeking Alpha: News & Analysis](https://apps.apple.com/us/app/id552799694) | 1 | 글자 크기, 속도 | Site is so slow it’s sometimes unusable in addition the any comment they personally don’t like |
| 181 | [App Store(us) Seeking Alpha: News & Analysis](https://apps.apple.com/us/app/id552799694) | 2 | 유료 벽, 속도 | Normally, seeking alpha is a great research tool. I haven’t been able to use it in the last few weeks though. … |
| 182 | [App Store(us) Seeking Alpha: News & Analysis](https://apps.apple.com/us/app/id552799694) | 3 | 유료 벽, 속도 | The product is great and I see it as invaluable, so nothing negative on that front. However, that’s not the pu… |
| 183 | [App Store(us) Seeking Alpha: News & Analysis](https://apps.apple.com/us/app/id552799694) | 1 | 일정, 유료 벽 | Price alerts no longer work after the latest update. It’s also not possible to contact SA support. If it isn’t… |
| 184 | [App Store(us) Seeking Alpha: News & Analysis](https://apps.apple.com/us/app/id552799694) | 1 | 유료 벽, 속도 | Seeking Alpha’s aggressive implementation of high cost subscriptions is indicative of a greedy company taking … |
| 185 | [App Store(us) Seeking Alpha: News & Analysis](https://apps.apple.com/us/app/id552799694) | 5 | 유료 벽 | Best of Breed by a Mile. Premium services are pricey but Wirth eve |
| 186 | [App Store(us) Seeking Alpha: News & Analysis](https://apps.apple.com/us/app/id552799694) | 2 | 유료 벽 | Been a subscriber for 2yrs. Why are you just now asking if I will “Accept All Cookies”? I don’t want to share … |
| 187 | [App Store(us) Seeking Alpha: News & Analysis](https://apps.apple.com/us/app/id552799694) | 1 | 유료 벽 | The commentary from the various writers on this platform are truly amazing, exceptional and inspiring !! I hav… |
| 188 | [App Store(us) Seeking Alpha: News & Analysis](https://apps.apple.com/us/app/id552799694) | 1 | 속도 | Tons of pro-Trump writers and articles but if you say one tiny thing negative (site is run by Israelis) you’ll… |
| 189 | [App Store(us) Stock Master: Investing Stocks](https://apps.apple.com/us/app/id591644846) | 2 | 광고, 한눈에, 유료 벽, 출처 | I have been using this app for 3 years now. All I want is to come and check stock prices and 52 week range. Di… |
| 190 | [App Store(us) Stock Master: Investing Stocks](https://apps.apple.com/us/app/id591644846) | 2 | 광고, 한눈에, 유료 벽 | I like most everything about the app except the ads and lack of sector and industry identification in summary … |
| 191 | [App Store(us) Stock Master: Investing Stocks](https://apps.apple.com/us/app/id591644846) | 1 | 광고, 유료 벽 | This app used to be great for watching stocks, adding to watchlists, and using indicators. Now all of a sudden… |
| 192 | [App Store(us) Stock Master: Investing Stocks](https://apps.apple.com/us/app/id591644846) | 1 | 광고, 속도 | Ads freezes app and advertisement is stuck |
| 193 | [App Store(us) Stock Master: Investing Stocks](https://apps.apple.com/us/app/id591644846) | 4 | 광고, 숫자 정확성 | This is a great app, except for the ads. Several have locked up my screen to where I had to reboot. Some are j… |
| 194 | [App Store(us) Stock Master: Investing Stocks](https://apps.apple.com/us/app/id591644846) | 1 | 광고, 편향 | Every other ad is a clickbait “you have virus” scam. I read into privacy policy and it’s horrible…basically th… |
| 195 | [App Store(us) Stock Master: Investing Stocks](https://apps.apple.com/us/app/id591644846) | 3 | 한눈에, 유료 벽 | i have email several times to ask to please add ipo's back and to make sure EVERY stock has a summary. we used… |
| 196 | [App Store(us) Stock Master: Investing Stocks](https://apps.apple.com/us/app/id591644846) | 5 | 출처 | Has become a great app. Keep it up! |
| 197 | [App Store(us) Stock Master: Investing Stocks](https://apps.apple.com/us/app/id591644846) | 1 | 광고 | The ads now cover your info for greater than 15 mins!!! |
| 198 | [App Store(us) Stock Master: Investing Stocks](https://apps.apple.com/us/app/id591644846) | 1 | 광고 | This app was great but the new update doesn’t allow adding tickers to the watchlist and now it’s riddled with … |
| 199 | [App Store(us) Stock Master: Investing Stocks](https://apps.apple.com/us/app/id591644846) | 1 | 광고 | All this new pop-up is becoming really annoying |
| 200 | [App Store(us) Stock Master: Investing Stocks](https://apps.apple.com/us/app/id591644846) | 1 | 유료 벽 | I have been using the app for years after paying a onetime "lifetime" subscription. Now the app will not allow… |
| 201 | [App Store(us) Stock Scanner Screener AI](https://apps.apple.com/us/app/id1531994046) | 1 | 숫자 정확성, 화면 구성, 출처 | “This app is outdated and does not perform as described. Signals are unreliable, the interface hasn’t been upd… |
| 202 | [App Store(us) Stock Scanner Screener AI](https://apps.apple.com/us/app/id1531994046) | 5 | 숫자 정확성, 유료 벽, 출처 | So far I haven’t put any money into the stocks it’s telling me to just to test the waters out but so far it ha… |
| 203 | [App Store(us) Stock Scanner Screener AI](https://apps.apple.com/us/app/id1531994046) | 1 | 숫자 정확성, 유료 벽 | This is one of those SCAM APPs HALF OF THE REVIEWS ARE PAID OR FAKE. This app is not that accurate Updated: af… |
| 204 | [App Store(us) Stock Scanner Screener AI](https://apps.apple.com/us/app/id1531994046) | 1 | 숫자 정확성, 속도 | I bought two weeks ago, now I can’t use it , it is loading all the time Noting wrong with my internet, other s… |
| 205 | [App Store(us) Stock Scanner Screener AI](https://apps.apple.com/us/app/id1531994046) | 1 | 유료 벽 | I bought the subscription and it keeps asking me to buy it instead of giving me use of my purchase. |
| 206 | [App Store(us) Stock Scanner Screener AI](https://apps.apple.com/us/app/id1531994046) | 1 | 숫자 정확성 | Tremendously disappointed could have been a long term customer |
| 207 | [App Store(us) Stock Scanner Screener AI](https://apps.apple.com/us/app/id1531994046) | 1 | 유료 벽 | Even after subscribing their service, it keep asking to subscribe. Reached out to support team and they are no… |
| 208 | [App Store(us) Stock Scanner Screener AI](https://apps.apple.com/us/app/id1531994046) | 5 | 유료 벽 | This scanner is a scam. There is no functionality. Do not subscribe to it. App does not open. It takes you to … |
| 209 | [App Store(us) Stock Scanner Screener AI](https://apps.apple.com/us/app/id1531994046) | 5 | 유료 벽 | I use the free version, and all their swing plays have hit for me so far I’m buying premium in the near future… |
| 210 | [App Store(us) Stock Scanner Screener AI](https://apps.apple.com/us/app/id1531994046) | 2 | 유료 벽 | The app has a major flaw. The developer knows it, it’s listed in the FAQ sections, and just puts it off on App… |
| 211 | [App Store(us) Stock Scanner Screener AI](https://apps.apple.com/us/app/id1531994046) | 1 | 광고 | Both a three month initial trial, but every page is loaded with upsell marketing on various features. I’m cons… |
| 212 | [App Store(us) Stock Scanner Screener AI](https://apps.apple.com/us/app/id1531994046) | 1 | 유료 벽 | This entire app is designed to take your money. Don’t even bother with it. I bought a test subscription, looke… |
| 213 | [App Store(us) TipRanks Stock Market Analysis](https://apps.apple.com/us/app/id1237516490) | 2 | 숫자 정확성, 화면 구성, 출처 | I really liked the layout and was using this religiously to track 3 of my accounts. I then started noticing di… |
| 214 | [App Store(us) TipRanks Stock Market Analysis](https://apps.apple.com/us/app/id1237516490) | 1 | 광고, 숫자 정확성, 화면 구성 | Clunky UI, delayed data points, market indicators are marked up. Ads ever 3 minutes likely a fraudulent app. |
| 215 | [App Store(us) TipRanks Stock Market Analysis](https://apps.apple.com/us/app/id1237516490) | 1 | 광고, 화면 구성 | It makes the UI experience very bad. |
| 216 | [App Store(us) TipRanks Stock Market Analysis](https://apps.apple.com/us/app/id1237516490) | 1 | 편향, 유료 벽 | Short version: TipRanks behaves like what it is: a pure predatory scam. Gives absolutely nothing without exorb… |
| 217 | [App Store(us) TipRanks Stock Market Analysis](https://apps.apple.com/us/app/id1237516490) | 2 | 유료 벽, 속도 | I was looking forward to this app. This is a very unfortunate, no thanks! Very slow to open articles. Forcing … |
| 218 | [App Store(us) TipRanks Stock Market Analysis](https://apps.apple.com/us/app/id1237516490) | 4 | 일정, 유료 벽 | Does not bombard me with foolish notifications. Gives me actionable insights that I can use for market researc… |
| 219 | [App Store(us) TipRanks Stock Market Analysis](https://apps.apple.com/us/app/id1237516490) | 1 | 숫자 정확성, 일정 | Latest release is full of bugs. Ticker UNH for example missed earnings yet data show a February strong Buy Rat… |
| 220 | [App Store(us) TipRanks Stock Market Analysis](https://apps.apple.com/us/app/id1237516490) | 5 | 편향, 출처 | This app is marvelous. But you know what would make it better? A fear & greed index so we don’t have to be con… |
| 221 | [App Store(us) TipRanks Stock Market Analysis](https://apps.apple.com/us/app/id1237516490) | 5 | 편향 | Very informative and always great to have 2nd, 3rd,4th opinions for future movies. Thank you. |
| 222 | [App Store(us) TipRanks Stock Market Analysis](https://apps.apple.com/us/app/id1237516490) | 2 | 광고 | Was a great app but recently they started filling it with a lot of pop up ads for real sketchy apps. |
| 223 | [App Store(us) TipRanks Stock Market Analysis](https://apps.apple.com/us/app/id1237516490) | 1 | 광고 | Blocking popups are very annoying |
| 224 | [App Store(us) TipRanks Stock Market Analysis](https://apps.apple.com/us/app/id1237516490) | 1 | 광고 | Unless you wanna pay monthly for this app don’t get it |
| 225 | [App Store(us) Vanguard: Save, Invest, Retire](https://apps.apple.com/us/app/id335186209) | 1 | 한눈에, 화면 구성 | I’ve been with Vanguard for many years, & if the Beacon “upgrade” is the same new one I’ve been struggling wit… |
| 226 | [App Store(us) Vanguard: Save, Invest, Retire](https://apps.apple.com/us/app/id335186209) | 1 | 숫자 정확성, 속도 | The app has a lot to love, but numerous quality issues. If you change a market order, the app locks up (you ca… |
| 227 | [App Store(us) Vanguard: Save, Invest, Retire](https://apps.apple.com/us/app/id335186209) | 1 | 속도 | plz test to publish update. |
| 228 | [App Store(us) Vanguard: Save, Invest, Retire](https://apps.apple.com/us/app/id335186209) | 3 | 속도 | It’s frustrating how long it takes to populate my account with stock appreciation or decline. This compared wi… |
| 229 | [App Store(us) Vanguard: Save, Invest, Retire](https://apps.apple.com/us/app/id335186209) | 1 | 속도 | App will not load anything, sits on splash page. Please add testing to your release process. This is a critica… |
| 230 | [App Store(us) Vanguard: Save, Invest, Retire](https://apps.apple.com/us/app/id335186209) | 5 | 출처 | Title: What Protections Does Vanguard Provide Its Retail Investors? Does Vanguard have meaningful protections … |
| 231 | [App Store(us) Vanguard: Save, Invest, Retire](https://apps.apple.com/us/app/id335186209) | 1 | 속도 | App freezes on load screen. Won’t open or load. |
| 232 | [App Store(us) Vanguard: Save, Invest, Retire](https://apps.apple.com/us/app/id335186209) | 1 | 숫자 정확성 | I used to love Vanguard.com and the Vanguard app. Unable to update the app (iOs is up to date) and web site ha… |
| 233 | [App Store(us) Vanguard: Save, Invest, Retire](https://apps.apple.com/us/app/id335186209) | 3 | 글자 크기 | Good app. A few things: Add dark mode. Make the sections that aren’t used frequently collapsable. Do not force… |
| 234 | [App Store(us) Vanguard: Save, Invest, Retire](https://apps.apple.com/us/app/id335186209) | 5 | 한눈에 | Vanguard app makes it so easy to use very simple and that’s why i ranked them 5stars plus all other features. |
| 235 | [App Store(us) Vanguard: Save, Invest, Retire](https://apps.apple.com/us/app/id335186209) | 1 | 속도 | Broken app! Please fix this |
| 236 | [App Store(us) Vanguard: Save, Invest, Retire](https://apps.apple.com/us/app/id335186209) | 5 | 화면 구성 | The Vanguard App is easy to navigate through, easy to complete a transaction, and easy to see how my investmen… |
| 237 | [App Store(us) Webull: Investing & Trading](https://apps.apple.com/us/app/id1179213067) | 1 | 화면 구성, 속도 | If you want to be behind the market consistently, then download this app. The deposit and transfer speeds are … |
| 238 | [App Store(us) Webull: Investing & Trading](https://apps.apple.com/us/app/id1179213067) | 1 | 화면 구성 | This app is just too busy with information I don’t need, think I can use, or what is the relevance. You need a… |
| 239 | [App Store(us) Webull: Investing & Trading](https://apps.apple.com/us/app/id1179213067) | 5 | 화면 구성 | I just love the layout and functionality of the Webull iOS app. The way you can move your limit orders up or d… |
| 240 | [App Store(us) Webull: Investing & Trading](https://apps.apple.com/us/app/id1179213067) | 1 | 속도 | I have sent them proof that they owe me money, and they did nothing about it. Lots of lags will cost you money… |
| 241 | [App Store(us) Webull: Investing & Trading](https://apps.apple.com/us/app/id1179213067) | 2 | 한눈에 | I have had this account for over 5 years and I’ve never been more disappointed. Between the support agent help… |
| 242 | [App Store(us) Webull: Investing & Trading](https://apps.apple.com/us/app/id1179213067) | 2 | 유료 벽 | I used to love this app, now here come the subscriptions. Got to squeeze you for more and more… |
| 243 | [App Store(us) Webull: Investing & Trading](https://apps.apple.com/us/app/id1179213067) | 1 | 유료 벽 | This used to be my favorite app, been a customer for a decade. And I trade quite a bit. Your customer service … |
| 244 | [App Store(us) Webull: Investing & Trading](https://apps.apple.com/us/app/id1179213067) | 1 | 속도 | It has been my experience that Webull freezes my account every time I remove money and demands documentation f… |
| 245 | [App Store(us) Webull: Investing & Trading](https://apps.apple.com/us/app/id1179213067) | 5 | 화면 구성 | I have trouble navigating, probably my fault, perhaps expecting too much from a phone app, can’t easily recogn… |
| 246 | [App Store(us) Webull: Investing & Trading](https://apps.apple.com/us/app/id1179213067) | 3 | 속도 | Decent platform. Like zero commissions but do question if I’m getting lagging fills because zero commissions. … |
| 247 | [App Store(us) Webull: Investing & Trading](https://apps.apple.com/us/app/id1179213067) | 5 | 한눈에 | Enjoying this for a beginner trader. Orders are processed pretty quick so that helps a lot. Clean and understa… |
| 248 | [App Store(us) Yahoo Finance: Stocks, Markets](https://apps.apple.com/us/app/id328412701) | 1 | 숫자 정확성, 속도, 출처 | After recent update Increasing problems with loading data… Newsfeeds disappearing, unable to access posts.. in… |
| 249 | [App Store(us) Yahoo Finance: Stocks, Markets](https://apps.apple.com/us/app/id328412701) | 1 | 숫자 정확성, 출처 | Could not update with iOS 10 while other open sources and android apps update ok |
| 250 | [App Store(us) Yahoo Finance: Stocks, Markets](https://apps.apple.com/us/app/id328412701) | 5 | 출처 | Yahoo Finance is my favorite source for financial news. Its coverage of the economy, companies, and the stock … |
| 251 | [App Store(us) Yahoo Finance: Stocks, Markets](https://apps.apple.com/us/app/id328412701) | 1 | 글자 크기 | Want to read a comment? Well you have to click to open to the full comment. Want to post a comment? Well you h… |
| 252 | [App Store(us) Yahoo Finance: Stocks, Markets](https://apps.apple.com/us/app/id328412701) | 1 | 숫자 정확성 | Tried deleting / reinstalling app and cycling iPhone on/off. Still not working. Phone software and Yahoo Finan… |
| 253 | [App Store(us) Yahoo Finance: Stocks, Markets](https://apps.apple.com/us/app/id328412701) | 4 | 일정 | An update has corrected my complaint. I will leave it below for the record , but the app is functioning as des… |
| 254 | [App Store(us) Yahoo Finance: Stocks, Markets](https://apps.apple.com/us/app/id328412701) | 1 | 일정 | Punishes real users, ignores bots. The community boards are overrun with bot spam — fake accounts pushing scam… |
| 255 | [App Store(us) Yahoo Finance: Stocks, Markets](https://apps.apple.com/us/app/id328412701) | 1 | 일정 | Price alerts don’t work at all. |
| 256 | [App Store(us) Yahoo Finance: Stocks, Markets](https://apps.apple.com/us/app/id328412701) | 1 | 화면 구성 | No longer shows day price range and 52 week price range for ETF. Can no longer edit or rearrange the key stati… |
| 257 | [App Store(us) Yahoo Finance: Stocks, Markets](https://apps.apple.com/us/app/id328412701) | 4 | 속도 | I used for a few years without any issues, but recently it stopped working by crashing when I try to open it |
| 258 | [App Store(us) Yahoo Finance: Stocks, Markets](https://apps.apple.com/us/app/id328412701) | 1 | 화면 구성 | new UI is trash. can’t find dividend history |
| 259 | [App Store(us) Yahoo Finance: Stocks, Markets](https://apps.apple.com/us/app/id328412701) | 4 | 출처 | Why does the yahoo AI seem to like to include 5-10 year old information and then slant its reviews as if there… |
| 260 | [Trustpilot barchart.com](https://www.trustpilot.com/review/barchart.com) | 1 | 광고, 숫자 정확성, 일정, 화면 구성, 글자 크기, 유료 벽, 속도, 출처 | If you’ve ever wanted to pay Wall Street prices for 1998 energy with 2025 bugs, congratulations—you’ve found y… |
| 261 | [Trustpilot barchart.com](https://www.trustpilot.com/review/barchart.com) | 5 | 숫자 정확성, 유료 벽, 출처 | Barchart's support team is one of the best I've had the pleasure of dealing with. The response is fast and fro… |
| 262 | [Trustpilot barchart.com](https://www.trustpilot.com/review/barchart.com) | 5 | 숫자 정확성, 편향, 유료 벽 | I have subscribed to many websites over the years and I have to say that Barchart is truly the best experience… |
| 263 | [Trustpilot barchart.com](https://www.trustpilot.com/review/barchart.com) | 5 | 화면 구성, 유료 벽 | The best stock watching and charting site I have ever seen. Create your own (real time) watch lists, portfolio… |
| 264 | [Trustpilot barchart.com](https://www.trustpilot.com/review/barchart.com) | 5 | 한눈에, 편향 | I have been a Barchart Premier member for many years, and I continue to be impressed by what they offer invest… |
| 265 | [Trustpilot barchart.com](https://www.trustpilot.com/review/barchart.com) | 5 | 한눈에, 화면 구성 | Ease of use, intuitive, many logical and comprehensive features yet simple. Response time is quick to any help… |
| 266 | [Trustpilot barchart.com](https://www.trustpilot.com/review/barchart.com) | 5 | 유료 벽, 출처 | As a premium subscriber I feel the barchart platform is a tremendous value. They are constantly improving the … |
| 267 | [Trustpilot barchart.com](https://www.trustpilot.com/review/barchart.com) | 1 | 속도, 출처 | Barchart provides very unreliable information. They often right articles to pump a stock so thier friends who … |
| 268 | [Trustpilot barchart.com](https://www.trustpilot.com/review/barchart.com) | 1 | 숫자 정확성, 유료 벽 | The site has been experiencing more breakdowns recently. Customer service and top management is really nonchal… |
| 269 | [Trustpilot barchart.com](https://www.trustpilot.com/review/barchart.com) | 1 | 편향, 출처 | I don't believe the %Chg data as shown on Barchart accounts for the impact of dividends/distributions. This wo… |
| 270 | [Trustpilot benzinga.com](https://www.trustpilot.com/review/benzinga.com) | 1 | 광고, 숫자 정확성, 일정, 유료 벽, 속도, 출처 | Benzinga.com is running what amounts to a bait-and-switch racket cloaked in financial jargon and false promise… |
| 271 | [Trustpilot benzinga.com](https://www.trustpilot.com/review/benzinga.com) | 1 | 광고, 일정, 유료 벽, 출처 | I recently purchased Benzinga Edge to try, figuring that I get some news alerts etc.. in a timely fashion, and… |
| 272 | [Trustpilot benzinga.com](https://www.trustpilot.com/review/benzinga.com) | 1 | 광고, 숫자 정확성, 출처 | I was in the market for a platform to track my portfolio throughout the day and decided to explore Benzinga Ed… |
| 273 | [Trustpilot benzinga.com](https://www.trustpilot.com/review/benzinga.com) | 1 | 유료 벽, 출처 | absolutely a scammer company. I joined their platform for a free trial of 14 days, but being a newcommer to th… |
| 274 | [Trustpilot benzinga.com](https://www.trustpilot.com/review/benzinga.com) | 1 | 화면 구성, 유료 벽 | After finding no way to delete my account on their website or app, I contacted customer service to delete my a… |
| 275 | [Trustpilot benzinga.com](https://www.trustpilot.com/review/benzinga.com) | 1 | 일정 | I purchased a lifetime membership to Benzinga and Benzinga Pro. I truly regret having done so. While the websi… |
| 276 | [Trustpilot benzinga.com](https://www.trustpilot.com/review/benzinga.com) | 1 | 일정 | SAVE YOUR MONEY ! STAY AWAY FROM BENZINGA !! This is one of the companies that takes your money then you are o… |
| 277 | [Trustpilot benzinga.com](https://www.trustpilot.com/review/benzinga.com) | 1 | 유료 벽 | I signed up for a years subscription, that was my first mistake with Benzinga....More loser recommendations th… |
| 278 | [Trustpilot benzinga.com](https://www.trustpilot.com/review/benzinga.com) | 1 | 유료 벽 | Subscribed to Benzinga Inner Circle, Matt Maley trade picks. Trade recommendations were to be received by emai… |
| 279 | [Trustpilot bloomberg.com](https://www.trustpilot.com/review/bloomberg.com) | 4 | 숫자 정확성, 일정, 화면 구성, 속도, 출처 | I’ve been using Bloomberg for over a year now - mostly to stay updated on market movements, company news, and … |
| 280 | [Trustpilot bloomberg.com](https://www.trustpilot.com/review/bloomberg.com) | 1 | 숫자 정확성, 유료 벽, 출처 | Dear Mr. Kliatchko, I have relied on Bloomberg for information and data for most of my fifty-year career in th… |
| 281 | [Trustpilot bloomberg.com](https://www.trustpilot.com/review/bloomberg.com) | 1 | 숫자 정확성, 편향 | I have listened to Annmarie Hordern on Bloomberg Surveillance for months saying that the "invest in America" t… |
| 282 | [Trustpilot bloomberg.com](https://www.trustpilot.com/review/bloomberg.com) | 2 | 편향, 일정 | I like the show bloomberg tv only for updates and earnings, but damn they are left leaning. If they were right… |
| 283 | [Trustpilot bloomberg.com](https://www.trustpilot.com/review/bloomberg.com) | 1 | 일정, 유료 벽 | The website was deceptive! I tried to cancel the day before renewal and it offered me half price, so I agreed … |
| 284 | [Trustpilot bloomberg.com](https://www.trustpilot.com/review/bloomberg.com) | 5 | 숫자 정확성, 출처 | Bloomberg Law has become an indispensable resource in my practice. The platform combines depth, reliability, a… |
| 285 | [Trustpilot bloomberg.com](https://www.trustpilot.com/review/bloomberg.com) | 1 | 편향, 유료 벽 | You cause to much fake news on what could happen Instead what is happening.Can not believe anything they say a… |
| 286 | [Trustpilot bloomberg.com](https://www.trustpilot.com/review/bloomberg.com) | 3 | 화면 구성, 유료 벽 | bloomberg is ok but not great. the news is good, but the app and website are glitchy. sometimes hard to find … |
| 287 | [Trustpilot briefing.com](https://www.trustpilot.com/review/briefing.com) | 2 | 한눈에, 숫자 정확성, 편향, 유료 벽 | I did think that their news feed was solid. I did not like the chat room. The Briefing guys that run it are go… |
| 288 | [Trustpilot cnbc.com](https://www.trustpilot.com/review/cnbc.com) | 1 | 화면 구성, 유료 벽 | t is really bad, I'm a paid subscriber and so far it's horrible to navigate and even sink with the smart TV's … |
| 289 | [Trustpilot cnbc.com](https://www.trustpilot.com/review/cnbc.com) | 1 | 광고, 편향 | 1) CPI comes out and CNBC is showing adverts...how crap can you get. They really have no idea to what is impor… |
| 290 | [Trustpilot cnbc.com](https://www.trustpilot.com/review/cnbc.com) | 1 | 숫자 정확성, 출처 | Recently, news is presented without having a true and accurate source, and the quality of the programs has dec… |
| 291 | [Trustpilot degiro.com](https://www.trustpilot.com/review/degiro.com) | 2 | 숫자 정확성, 유료 벽, 출처 | THIS REVIEW HAS BEEN EDITED AND DOWNGRADED FIRST FROM 4 TO 3 STARS THEN TO 2 STARS and was published at the po… |
| 292 | [Trustpilot etoro.com](https://www.trustpilot.com/review/etoro.com) | 1 | 일정, 유료 벽 | My dissatisfaction with eToro's customer experience is on another level.I paid for Premium, which is supposed … |
| 293 | [Trustpilot etoro.com](https://www.trustpilot.com/review/etoro.com) | 1 | 한눈에, 숫자 정확성 | Can a real person answer? because it seems nobody is reading what I wrote here, including the update. After 9 … |
| 294 | [Trustpilot etoro.com](https://www.trustpilot.com/review/etoro.com) | 1 | 화면 구성, 유료 벽 | Been with etoro for years and they recently updated the App. It is really hard to use and doesn’t clearly show… |
| 295 | [Trustpilot etrade.com](https://www.trustpilot.com/review/etrade.com) | 1 | 일정, 출처 | My experience with E*TRADE/Morgan Stanley Private Bank has been absolutely appalling. Following one failed ACH… |
| 296 | [Trustpilot etrade.com](https://www.trustpilot.com/review/etrade.com) | 1 | 화면 구성, 출처 | E*TRADE’s backend infrastructure is an absolute joke. I wasted five agonizing hours today trying to complete w… |
| 297 | [Trustpilot etrade.com](https://www.trustpilot.com/review/etrade.com) | 1 | 광고, 출처 | I want to warn other consumers about my extremely disappointing experience with E*TRADE Premier Savings Accoun… |
| 298 | [Trustpilot etrade.com](https://www.trustpilot.com/review/etrade.com) | 1 | 숫자 정확성, 출처 | NEVER TAKE YOUR FINANCIAL FUTURE FOR GRANTED 💳🌎 One of the biggest lessons I’ve learned is that making money… |
| 299 | [Trustpilot etrade.com](https://www.trustpilot.com/review/etrade.com) | 1 | 숫자 정확성, 출처 | A FINANCIAL LESSON I WILL NEVER FORGET 💼🌻 I’ve always believed that financial stability comes from making th… |
| 300 | [Trustpilot etrade.com](https://www.trustpilot.com/review/etrade.com) | 1 | 유료 벽, 출처 | E-Trade may be ok for buying and selling stocks, etc, but when it comes to banking. forget it. They are the ab… |
| 301 | [Trustpilot etrade.com](https://www.trustpilot.com/review/etrade.com) | 1 | 숫자 정확성, 출처 | Run. I am extremely frustrated with my experience with E*TRADE. I have spent approximately 3.5 hours dealing w… |
| 302 | [Trustpilot fidelity.com](https://www.trustpilot.com/review/fidelity.com) | 1 | 편향, 일정, 유료 벽 | I'm a 5 month old customer experiencing Fidelity customer service for the first time. I've tried both the gene… |
| 303 | [Trustpilot fidelity.com](https://www.trustpilot.com/review/fidelity.com) | 1 | 숫자 정확성, 출처 | I trusted this firm with my money and they cost me $10k by executing my trade incorrectly. Then, instead of fi… |
| 304 | [Trustpilot fidelity.com](https://www.trustpilot.com/review/fidelity.com) | 1 | 숫자 정확성, 출처 | I have had an absolutely terrible experience with NetBenefits, and I would strongly advise anyone considering … |
| 305 | [Trustpilot fidelity.com](https://www.trustpilot.com/review/fidelity.com) | 2 | 일정, 출처 | Fidelity Investments — ★★☆☆☆ (2/5) I recently contacted Fidelity to explore transferring a substantial investm… |
| 306 | [Trustpilot fidelity.com](https://www.trustpilot.com/review/fidelity.com) | 1 | 한눈에, 화면 구성 | I honestly didn't know what to do when I suddenly couldn't access my account anymore. I had been using the pla… |
| 307 | [Trustpilot finbox.com](https://www.trustpilot.com/review/finbox.com) | 1 | 유료 벽, 출처 | FinBox tricked me. I searched "QQQ free cash flow yield" on Google and found their page titled "EV / Free Cash… |
| 308 | [Trustpilot finbox.com](https://www.trustpilot.com/review/finbox.com) | 2 | 숫자 정확성, 유료 벽 | I used this provider for almost a year and was in general satisfied with it- it is very good value for money. … |
| 309 | [Trustpilot finchat.io](https://www.trustpilot.com/review/finchat.io) | 1 | 유료 벽, 출처 | Another dodgy investment website, be careful Another dodgy investment website. Once you start a monthly subscr… |
| 310 | [Trustpilot finimize.com](https://www.trustpilot.com/review/finimize.com) | 5 | 한눈에, 일정 | Love that news come as push notifications, are concise (2, 3 mins) and even available in audio. Love that stuf… |
| 311 | [Trustpilot finimize.com](https://www.trustpilot.com/review/finimize.com) | 1 | 한눈에, 유료 벽 | Like a lot of companies these days, finalize lord automatically tries to take money from your account or credi… |
| 312 | [Trustpilot fiscal.ai](https://www.trustpilot.com/review/fiscal.ai) | 5 | 일정, 유료 벽, 출처 | Incredible value for what you pay. The platform updates numbers nearly as fast as companies drop their earning… |
| 313 | [Trustpilot fiscal.ai](https://www.trustpilot.com/review/fiscal.ai) | 5 | 숫자 정확성, 일정, 출처 | Absolute game-changer for stock research! Fiscal.ai makes it incredibly easy to find financial data and summar… |
| 314 | [Trustpilot fiscal.ai](https://www.trustpilot.com/review/fiscal.ai) | 5 | 한눈에, 출처 | Fiscal has become my go-to platform for financial research. Having fundamentals, charting, and deep-dive resea… |
| 315 | [Trustpilot fiscal.ai](https://www.trustpilot.com/review/fiscal.ai) | 5 | 일정, 출처 | This website is honestly incredible, I use it every day to monitor the performance of my portfolio holdings, a… |
| 316 | [Trustpilot fiscal.ai](https://www.trustpilot.com/review/fiscal.ai) | 1 | 유료 벽, 출처 | Another dodgy investment website, be careful. Once you start a monthly subscription, canceling is impossible. … |
| 317 | [Trustpilot fool.com](https://www.trustpilot.com/review/fool.com) | 1 | 광고, 편향, 출처 | Mostly Clickbait. I'm getting very annoyed at all their advertisements and articles. Their articles intentiona… |
| 318 | [Trustpilot fool.com](https://www.trustpilot.com/review/fool.com) | 1 | 편향, 유료 벽, 출처 | Massive losses. Here's the reality: Heavy focus on high-growth tech stocks "Buy and hold forever" mentality Re… |
| 319 | [Trustpilot fool.com](https://www.trustpilot.com/review/fool.com) | 1 | 광고, 편향 | Spammers! DO NOT GIVE THEM YOUR EMAIL. I used to read their Newsletters, years ago. Recently I fell for their … |
| 320 | [Trustpilot fool.com](https://www.trustpilot.com/review/fool.com) | 1 | 편향, 유료 벽 | I’m not a fan of The Motley Fool’s content. A lot of their articles feel overly promotional, as if the primary… |
| 321 | [Trustpilot fool.com](https://www.trustpilot.com/review/fool.com) | 1 | 광고, 유료 벽 | Motley Fool used to be good until covid in 2020. Pricing was reasonable too. Tom Gardner, one of the two found… |
| 322 | [Trustpilot freetrade.io](https://www.trustpilot.com/review/freetrade.io) | 2 | 숫자 정확성, 속도, 출처 | I have been investing in FreeTrade for a while. I have to say that their customer service is terrible and slow… |
| 323 | [Trustpilot freetrade.io](https://www.trustpilot.com/review/freetrade.io) | 5 | 화면 구성, 유료 벽 | An easy to navigate and understand platform, for people new to stocks and shares trading/investments. I feel I… |
| 324 | [Trustpilot ft.com](https://www.trustpilot.com/review/ft.com) | 1 | 한눈에, 화면 구성, 유료 벽 | I tried to cancel a monthly Financial Times subscription and the process is deliberately designed to discourag… |
| 325 | [Trustpilot ft.com](https://www.trustpilot.com/review/ft.com) | 1 | 유료 벽, 출처 | My principal complaint is that when I canceled my subscription FT tried to charge me for another YEAR (about $… |
| 326 | [Trustpilot gurufocus.com](https://www.trustpilot.com/review/gurufocus.com) | 5 | 편향, 출처 | This is an unbelievable trustworthy site! No promotion of stock by people who own it themselves, but objective… |
| 327 | [Trustpilot ig.com](https://www.trustpilot.com/review/ig.com) | 2 | 한눈에, 숫자 정확성, 화면 구성, 글자 크기, 속도, 출처 | The issues I would like to highlight are as follows forced platform migration Degradation of trade execution D… |
| 328 | [Trustpilot ig.com](https://www.trustpilot.com/review/ig.com) | 5 | 한눈에, 화면 구성 | Platform easy and informative to use everything needed is in one place and easy navigate |
| 329 | [Trustpilot ig.com](https://www.trustpilot.com/review/ig.com) | 1 | 숫자 정확성, 화면 구성 | Really disappointing experience with IG, signed up for an cashback offer as a new client. However I followed t… |
| 330 | [Trustpilot interactivebrokers.com](https://www.trustpilot.com/review/interactivebrokers.com) | 1 | 한눈에, 속도 | IBKR MADE ME LOSE MORE THAN 3 MILLION DOLLARS I've been keeping tabs on how many times IBKR Desktop couldn't d… |
| 331 | [Trustpilot interactivebrokers.com](https://www.trustpilot.com/review/interactivebrokers.com) | 1 | 일정, 출처 | I have been unable to access my Interactive Brokers account since approximately August 2026. The problem start… |
| 332 | [Trustpilot interactivebrokers.com](https://www.trustpilot.com/review/interactivebrokers.com) | 5 | 한눈에, 숫자 정확성 | Interactive Brokers is a great online broker platform with everything you would ever need. It is simple to con… |
| 333 | [Trustpilot investing.com](https://www.trustpilot.com/review/investing.com) | 5 | 화면 구성, 속도, 출처 | Providers many sources of information. App is very easy to navigate and loads pages quickly. |
| 334 | [Trustpilot investing.com](https://www.trustpilot.com/review/investing.com) | 4 | 광고, 유료 벽, 속도 | Been using their app for portfolio tracking since many years now. It works fine although sometimes when many t… |
| 335 | [Trustpilot investing.com](https://www.trustpilot.com/review/investing.com) | 1 | 광고, 유료 벽 | I subscribed to the Pro+ plan expecting a complete service and access to the information and features advertis… |
| 336 | [Trustpilot investing.com](https://www.trustpilot.com/review/investing.com) | 5 | 편향, 유료 벽 | I am an active trader and watch the stock market closely. I stumbled upon “Investing.com “ and use it daily to… |
| 337 | [Trustpilot investing.com](https://www.trustpilot.com/review/investing.com) | 4 | 광고, 출처 | Dear Investing.com this is not to complain about your company. It is to warn you that I when on your spot silv… |
| 338 | [Trustpilot investing.com](https://www.trustpilot.com/review/investing.com) | 1 | 광고, 유료 벽 | Their ad gave the impression that subscribers can access the curated list when he subscribe to pro plan. Upon … |
| 339 | [Trustpilot investing.com](https://www.trustpilot.com/review/investing.com) | 4 | 한눈에 | I can see at a glance a whole lot of info. Best |
| 340 | [Trustpilot investing.com](https://www.trustpilot.com/review/investing.com) | 1 | 한눈에 | I have repeatedly observed Investing.com displaying extremely low and misleading percentage changes despite si… |
| 341 | [Trustpilot investing.com](https://www.trustpilot.com/review/investing.com) | 1 | 유료 벽 | Canceling their subscription is a pain. The website is not really friendly. Furthermore, they changed my expir… |
| 342 | [Trustpilot investing.com](https://www.trustpilot.com/review/investing.com) | 5 | 숫자 정확성 | I am not a super knowledgeable investor so the articles on this site are very helpful. All angles of a possibl… |
| 343 | [Trustpilot investing.com](https://www.trustpilot.com/review/investing.com) | 2 | 유료 벽 | Investing Pro is disappointing and misleading. I subscribed to InvestingPro expecting access to the advanced f… |
| 344 | [Trustpilot investing.com](https://www.trustpilot.com/review/investing.com) | 5 | 숫자 정확성 | the information is accurate and the platform is very user friendly |
| 345 | [Trustpilot investopedia.com](https://www.trustpilot.com/review/investopedia.com) | 5 | 한눈에, 유료 벽, 출처 | I have been using investopedia for my financial questions for many years now. I love the contributions to the … |
| 346 | [Trustpilot investorplace.com](https://www.trustpilot.com/review/investorplace.com) | 1 | 한눈에, 숫자 정확성, 유료 벽 | I called and cancelled my service to Fry's Investment report SEVERAL YEARS AGO. The representative had assured… |
| 347 | [Trustpilot investorplace.com](https://www.trustpilot.com/review/investorplace.com) | 2 | 편향, 유료 벽 | After subscribing to Louie Navellier Growth Investor newsletter online for years, now IVP will not allow me to… |
| 348 | [Trustpilot investorplace.com](https://www.trustpilot.com/review/investorplace.com) | 2 | 편향, 유료 벽 | As has been said in previous reviews by others, these guys engage in a lot of hype and fear tactics that encou… |
| 349 | [Trustpilot investorplace.com](https://www.trustpilot.com/review/investorplace.com) | 5 | 일정, 화면 구성 | Michell D., was a very professional and answered and resolved all my questions as to not receiving Louis Navel… |
| 350 | [Trustpilot investors.com](https://www.trustpilot.com/review/investors.com) | 1 | 광고, 화면 구성 | The info chart info is good, that's the only thing. The website mechanics are terrible. It's hard to navigate … |
| 351 | [Trustpilot koyfin.com](https://www.trustpilot.com/review/koyfin.com) | 2 | 유료 벽 | Unfair marketing, they tease you in with a rebate, but there's no way you can get it. I'm looking at a current… |
| 352 | [Trustpilot koyfin.com](https://www.trustpilot.com/review/koyfin.com) | 5 | 일정 | I'm a retail investor/trader with a few years' experience in the markets. Previously I relied on the abundance… |
| 353 | [Trustpilot m1.com](https://www.trustpilot.com/review/m1.com) | 1 | 편향, 출처 | I had a very disappointing experience with M1 Finance. I originally liked the platform and was interested in u… |
| 354 | [Trustpilot marketbeat.com](https://www.trustpilot.com/review/marketbeat.com) | 1 | 화면 구성, 유료 벽 | Your system is a joke. Website is look like from 2005. Hard to navigate. Useless subscription. All these are f… |
| 355 | [Trustpilot marketbeat.com](https://www.trustpilot.com/review/marketbeat.com) | 1 | 숫자 정확성, 출처 | I have submitted information to you several times but you have ignored me. The information I submitted concern… |
| 356 | [Trustpilot marketbeat.com](https://www.trustpilot.com/review/marketbeat.com) | 4 | 한눈에, 유료 벽 | MarketBeat makes a lot of useful market information and stock detail available in a very user-friendly site an… |
| 357 | [Trustpilot marketbeat.com](https://www.trustpilot.com/review/marketbeat.com) | 4 | 한눈에, 출처 | The format, content, and level of detail provided wrt stocks and ratings make this a valuable resource. I also… |
| 358 | [Trustpilot marketbeat.com](https://www.trustpilot.com/review/marketbeat.com) | 4 | 편향, 출처 | Well sourced. Unbiased. Greatly appreciate the fact driven insights. |
| 359 | [Trustpilot marketbeat.com](https://www.trustpilot.com/review/marketbeat.com) | 5 | 숫자 정확성, 유료 벽 | MarketBeat has built a strong reputation by making stock market research more accessible for everyday investor… |
| 360 | [Trustpilot marketscreener.com](https://www.trustpilot.com/review/marketscreener.com) | 5 | 화면 구성, 유료 벽, 출처 | I decided to pay for the annual subscription after a couple of test-month. Good source of information, nice hu… |
| 361 | [Trustpilot marketscreener.com](https://www.trustpilot.com/review/marketscreener.com) | 1 | 유료 벽, 출처 | I wanted to read an article and it said sign up for free. I did and it would not let me read the article sayin… |
| 362 | [Trustpilot marketscreener.com](https://www.trustpilot.com/review/marketscreener.com) | 5 | 숫자 정확성, 출처 | great tool for semi-professional investment management, reliable, good coverage, up to date and easy to use |
| 363 | [Trustpilot marketwatch.com](https://www.trustpilot.com/review/marketwatch.com) | 1 | 편향, 유료 벽, 출처 | MarketWatch is far from a reliable source of news or information for the general public let alone anyone with … |
| 364 | [Trustpilot marketwatch.com](https://www.trustpilot.com/review/marketwatch.com) | 1 | 숫자 정확성, 편향 | Fear spreading it's all they do. There isn't one realistic or positive article ever since I've started looking… |
| 365 | [Trustpilot marketwatch.com](https://www.trustpilot.com/review/marketwatch.com) | 3 | 광고, 편향 | MarketWatch has some useful updates here and there, but lately the site feels overloaded with ads and clickbai… |
| 366 | [Trustpilot marketwatch.com](https://www.trustpilot.com/review/marketwatch.com) | 2 | 편향, 유료 벽 | I use the free features. Would never pay. Marketwatch is openly biased left and anti-Trump. All you have to do… |
| 367 | [Trustpilot marketwatch.com](https://www.trustpilot.com/review/marketwatch.com) | 1 | 유료 벽, 속도 | I was a subscriber in Marketwatch for one year. In October 2024 they said that AMD stock price will increase a… |
| 368 | [Trustpilot marketwatch.com](https://www.trustpilot.com/review/marketwatch.com) | 1 | 편향, 유료 벽 | I've been going on marketwatch.com website since the very beginning in the 90s. They used to be a legitimate w… |
| 369 | [Trustpilot marketwatch.com](https://www.trustpilot.com/review/marketwatch.com) | 1 | 한눈에, 유료 벽 | The website is a scam because, instead of giving you a quote you asked for, it asks you for your data then sho… |
| 370 | [Trustpilot marketwatch.com](https://www.trustpilot.com/review/marketwatch.com) | 1 | 편향, 유료 벽 | Been reading this site for years for the financial commentary, but there is too much political slant on many o… |
| 371 | [Trustpilot marketwatch.com](https://www.trustpilot.com/review/marketwatch.com) | 1 | 숫자 정확성, 편향 | One star isn't low enough for these parasites. I simply tried commenting on there most recent article vilifyin… |
| 372 | [Trustpilot moomoo.com](https://www.trustpilot.com/review/moomoo.com) | 5 | 한눈에, 숫자 정확성, 일정, 화면 구성, 출처 | I have been using moomoo for US stock trading, and the overall user experience is top-notch. The market data i… |
| 373 | [Trustpilot moomoo.com](https://www.trustpilot.com/review/moomoo.com) | 5 | 한눈에, 화면 구성, 출처 | I’ve had a positive experience using Moomoo as my investment platform. The app offers a clean, intuitive inter… |
| 374 | [Trustpilot moomoo.com](https://www.trustpilot.com/review/moomoo.com) | 5 | 한눈에, 화면 구성 | I have been using Moomoo for just over 6 months now. I was quite new to investing when I first started out. I … |
| 375 | [Trustpilot moomoo.com](https://www.trustpilot.com/review/moomoo.com) | 5 | 숫자 정확성, 출처 | Overall, moomoo provide me a good user experience, specifically it's AI function is reliable on using the skil… |
| 376 | [Trustpilot morningbrew.com](https://www.trustpilot.com/review/morningbrew.com) | 2 | 광고, 한눈에, 편향, 화면 구성, 유료 벽, 출처 | The experience is informative & brief enough compared to TV or longer articles that I haven't cancelled. Humor… |
| 377 | [Trustpilot morningbrew.com](https://www.trustpilot.com/review/morningbrew.com) | 1 | 편향, 출처 | Their bias has become increasingly blatant. Every article is dripping with liberal agendas or straight up prop… |
| 378 | [Trustpilot morningbrew.com](https://www.trustpilot.com/review/morningbrew.com) | 1 | 편향, 유료 벽 | Had been a subscriber for a couple of years. The newsletter is very biased and left leaning. I had hopes that … |
| 379 | [Trustpilot morningbrew.com](https://www.trustpilot.com/review/morningbrew.com) | 2 | 편향, 유료 벽 | I used to love reading this newsletter, but it has become increasingly left leaning and biased. I’m not sure w… |
| 380 | [Trustpilot morningbrew.com](https://www.trustpilot.com/review/morningbrew.com) | 1 | 편향, 유료 벽 | I unsubscribed this morning. I want to read the news. I don’t want the person “reporting” to make judgments ab… |
| 381 | [Trustpilot morningbrew.com](https://www.trustpilot.com/review/morningbrew.com) | 4 | 한눈에, 화면 구성 | On of my go to services for getting up to speed with the markets. Short and to the point, at the expense of cl… |
| 382 | [Trustpilot morningbrew.com](https://www.trustpilot.com/review/morningbrew.com) | 5 | 유료 벽 | At first I was skeptical. I get enough emails as it is, so the idea of subscribing for daily news made me hesi… |
| 383 | [Trustpilot morningbrew.com](https://www.trustpilot.com/review/morningbrew.com) | 1 | 편향 | What's the point of curated news, if it is completely biased? This curated news by Morning Brew is entirely to… |
| 384 | [Trustpilot morningbrew.com](https://www.trustpilot.com/review/morningbrew.com) | 1 | 편향 | Way too biased. Very pro left, far left, Biden, Harris and so on. It not journalism its opinions. What's the p… |
| 385 | [Trustpilot morningbrew.com](https://www.trustpilot.com/review/morningbrew.com) | 1 | 유료 벽 | No way to unsubscribe. TOO MUCH SPAM |
| 386 | [Trustpilot morningbrew.com](https://www.trustpilot.com/review/morningbrew.com) | 1 | 출처 | Thought it was apt to post since the event was posted by Trust Pilot, whose VP of marketing called their custo… |
| 387 | [Trustpilot morningbrew.com](https://www.trustpilot.com/review/morningbrew.com) | 1 | 편향 | If you want liberal tears and biased opinions that are being stated as fact than this is your letter! Just onc… |
| 388 | [Trustpilot morningstar.com](https://www.trustpilot.com/review/morningstar.com) | 1 | 한눈에, 유료 벽, 출처 | I have tried to cancel my Morningstar Australia subscription and have been met with obstacles at every turn. T… |
| 389 | [Trustpilot morningstar.com](https://www.trustpilot.com/review/morningstar.com) | 1 | 숫자 정확성, 유료 벽, 출처 | If you're a Morningstar fan using Safari on a Mac, then BUYER BEWARE! Sure you could switch to Google Chrome, … |
| 390 | [Trustpilot morningstar.com](https://www.trustpilot.com/review/morningstar.com) | 1 | 화면 구성, 유료 벽 | I have been a premium member for years and this is my last year finishing in November. They just changed the l… |
| 391 | [Trustpilot morningstar.com](https://www.trustpilot.com/review/morningstar.com) | 1 | 유료 벽, 속도 | I have been a paid subscriber for years. Their fund analysis has been my go-to guide for fund purchases. The p… |
| 392 | [Trustpilot morningstar.com](https://www.trustpilot.com/review/morningstar.com) | 1 | 광고, 유료 벽 | I have used the watchlist functionality of Morningstar for probably 2 decades. Now these idiots apparently thi… |
| 393 | [Trustpilot morningstar.com](https://www.trustpilot.com/review/morningstar.com) | 1 | 유료 벽, 속도 | Mstar is really slow to fix problems I have experienced with exporting various views of my data to Excel. I vi… |
| 394 | [Trustpilot morningstar.com](https://www.trustpilot.com/review/morningstar.com) | 1 | 숫자 정확성, 유료 벽 | I wouldn’t give one star, except that’s the only way I can actually make this review. Morningstar is highly co… |
| 395 | [Trustpilot morningstar.com](https://www.trustpilot.com/review/morningstar.com) | 2 | 유료 벽, 출처 | Not saying the advice on the website is terrible, but any website that forces you to call them, wait on hold a… |
| 396 | [Trustpilot nasdaq.com](https://www.trustpilot.com/review/nasdaq.com) | 1 | 광고, 출처 | nasdaq This company advertised for data entry job and its fake. They trap us by asking money and promise to gi… |
| 397 | [Trustpilot nasdaq.com](https://www.trustpilot.com/review/nasdaq.com) | 1 | 숫자 정확성, 화면 구성 | One of my very favorite web sites that I have used for years. Now that they removed the "go to old web site" o… |
| 398 | [Trustpilot nasdaq.com](https://www.trustpilot.com/review/nasdaq.com) | 1 | 일정, 화면 구성 | The new changes to the website made in September 2019 make it difficult to navigate and what was once a websit… |
| 399 | [Trustpilot nasdaq.com](https://www.trustpilot.com/review/nasdaq.com) | 1 | 광고, 출처 | Agree that new homepage is a big mistake. Used to be easy to view your watchlist, now just a page of advertisi… |
| 400 | [Trustpilot public.com](https://www.trustpilot.com/review/public.com) | 1 | 숫자 정확성, 출처 | You know how they say that if it's too good to be true, it usually is? Well, that's the case with Public.com. … |
| 401 | [Trustpilot robinhood.com](https://www.trustpilot.com/review/robinhood.com) | 5 | 한눈에, 속도 | Robinhood nailed “easy,” but it still cuts corners. 🚫 No real human support when accounts freeze. 🚫 PFOF hid… |
| 402 | [Trustpilot robinhood.com](https://www.trustpilot.com/review/robinhood.com) | 1 | 숫자 정확성, 출처 | Consistently unreliable and erroneous market data deteriorates trust in this platform. The user agreement expl… |
| 403 | [Trustpilot robinhood.com](https://www.trustpilot.com/review/robinhood.com) | 1 | 속도, 출처 | Do not trust Robinhood with your cash. After opening a brokerage account and credit card and transferring my f… |
| 404 | [Trustpilot robinhood.com](https://www.trustpilot.com/review/robinhood.com) | 4 | 글자 크기, 유료 벽 | 1.Display total premium collected under option positions so that I don’t have to calculate it by multiplying c… |
| 405 | [Trustpilot robinhood.com](https://www.trustpilot.com/review/robinhood.com) | 4 | 일정, 화면 구성 | Great customer service with room for platform improvements Overall, I enjoy using Robinhood for both long-term… |
| 406 | [Trustpilot saxo.com](https://www.trustpilot.com/review/saxo.com) | 4 | 일정, 화면 구성 | Have good english book selection that is hard to find at physical bookstore. Delivery time is also fast and th… |
| 407 | [Trustpilot seekingalpha.com](https://www.trustpilot.com/review/seekingalpha.com) | 1 | 광고, 한눈에, 일정, 유료 벽 | I have been exactly replicating the Alpha Picks portfolio since April 2026, and my real-world result is a 1% l… |
| 408 | [Trustpilot seekingalpha.com](https://www.trustpilot.com/review/seekingalpha.com) | 1 | 한눈에, 유료 벽, 출처 | Unauthorized Billing: Falsely confirmed cancellation and refused to refund! If I could give 0 stars, I would. … |
| 409 | [Trustpilot seekingalpha.com](https://www.trustpilot.com/review/seekingalpha.com) | 5 | 편향, 유료 벽, 출처 | Seeking Alpha is a great resource because it is independent & multiple anslysts review each stock. You have ac… |
| 410 | [Trustpilot seekingalpha.com](https://www.trustpilot.com/review/seekingalpha.com) | 4 | 광고, 유료 벽 | The issue I discussed with your rep was handled immediately and I was satisfied with it. However over the week… |
| 411 | [Trustpilot seekingalpha.com](https://www.trustpilot.com/review/seekingalpha.com) | 1 | 속도, 출처 | Do not sign up for the Pro Quant Portfolio portfolio that costs in the region of $2,400 per year. Why? 1) Have… |
| 412 | [Trustpilot seekingalpha.com](https://www.trustpilot.com/review/seekingalpha.com) | 2 | 광고, 편향 | In Jan-July 2026 I bought AP's existing and new "Strong Buy" recommendations but only 6/31 are in profit with … |
| 413 | [Trustpilot seekingalpha.com](https://www.trustpilot.com/review/seekingalpha.com) | 1 | 화면 구성, 유료 벽 | Seeking Alpha charged me $299 on May 19, 2026, following an introductory subscription using ~$5 as a bait. Bef… |
| 414 | [Trustpilot seekingalpha.com](https://www.trustpilot.com/review/seekingalpha.com) | 4 | 유료 벽 | I signed up for a Growth & Income subscription, but quickly realized that I wanted their PQP subscription inst… |
| 415 | [Trustpilot seekingalpha.com](https://www.trustpilot.com/review/seekingalpha.com) | 4 | 일정 | I have been using Alpha Picks for around two years now. One thing I've noticed is that many picks seem to jump… |
| 416 | [Trustpilot seekingalpha.com](https://www.trustpilot.com/review/seekingalpha.com) | 1 | 유료 벽 | Our annual Premium plan auto-renewed on Nov 4, 2026 and $299 was charged. We cancelled the same day, within ho… |
| 417 | [Trustpilot seekingalpha.com](https://www.trustpilot.com/review/seekingalpha.com) | 1 | 출처 | I am disappointed with the reliability of Seeking Alpha's stock recommendations. On June 15, 2026, SNEX was in… |
| 418 | [Trustpilot seekingalpha.com](https://www.trustpilot.com/review/seekingalpha.com) | 2 | 속도 | They spend a ton on networks and marketing and will tout an unbelievable return against the SPY. this is very … |
| 419 | [Trustpilot simplywall.st](https://www.trustpilot.com/review/simplywall.st) | 5 | 일정, 출처 | great info from multiple sources. timely alerts. the ‘blob’ is a very clear tool to compare stocks |
| 420 | [Trustpilot simplywall.st](https://www.trustpilot.com/review/simplywall.st) | 5 | 한눈에, 화면 구성 | I've used Simply Wall St for several years and it's become part of how I follow the market. The design is clea… |
| 421 | [Trustpilot simplywall.st](https://www.trustpilot.com/review/simplywall.st) | 3 | 화면 구성, 유료 벽 | I like the overall idea and layout and the information you give but for premium order i got, i feel i get less… |
| 422 | [Trustpilot simplywall.st](https://www.trustpilot.com/review/simplywall.st) | 5 | 한눈에, 출처 | Very simple to use. Lots of email updates with useful insights into my stocks. Also love the snowflake chart |
| 423 | [Trustpilot stockanalysis.com](https://www.trustpilot.com/review/stockanalysis.com) | 5 | 광고, 한눈에, 화면 구성, 유료 벽 | Clear user interface and data presentation. No clutter, no ads. Very useful free version, paid one (attractive… |
| 424 | [Trustpilot stockanalysis.com](https://www.trustpilot.com/review/stockanalysis.com) | 5 | 광고, 유료 벽 | This website is pretty good at providing ad-free market data with a subscription. |
| 425 | [Trustpilot stockanalysis.com](https://www.trustpilot.com/review/stockanalysis.com) | 5 | 한눈에, 일정 | No fluff—simple and effective. Lots of alerts and information—way more than I need. Definitely the best! |
| 426 | [Trustpilot stockcharts.com](https://www.trustpilot.com/review/stockcharts.com) | 5 | 유료 벽, 출처 | I am extremely satisfied StockCharts subscriber. StockCharts, with its various charting platforms, indicators,… |
| 427 | [Trustpilot stockcharts.com](https://www.trustpilot.com/review/stockcharts.com) | 5 | 유료 벽, 출처 | You guys do a lot of great work both here and on your youtube channel I've subscribed to. I really appreciate … |
| 428 | [Trustpilot stockcharts.com](https://www.trustpilot.com/review/stockcharts.com) | 5 | 숫자 정확성, 유료 벽 | Accurate charts for major indices and the minors. Multiple opportunities during the year to save money on subs… |
| 429 | [Trustpilot stockrover.com](https://www.trustpilot.com/review/stockrover.com) | 3 | 숫자 정확성, 화면 구성, 유료 벽, 속도 | I pay for the top tier subscription. The information you get for the companies is really good if they are nort… |
| 430 | [Trustpilot stockrover.com](https://www.trustpilot.com/review/stockrover.com) | 2 | 화면 구성, 속도 | The site is like 15 years behind. The UI/UX is very old and slow. They do have tons of metrics, but it’s a pai… |
| 431 | [Trustpilot stockrover.com](https://www.trustpilot.com/review/stockrover.com) | 1 | 한눈에, 숫자 정확성 | BUYER BEWARE. I was dollar cost averaging out of certain stocks and I didn’t realize this: Stockrover was STUC… |
| 432 | [Trustpilot stocktitan.net](https://www.trustpilot.com/review/stocktitan.net) | 5 | 광고, 화면 구성, 유료 벽, 출처 | Update #3 - the subscription to Gold for 1-year has paid for itself in 1 day due to the Argus Momentum tool. U… |
| 433 | [Trustpilot stocktitan.net](https://www.trustpilot.com/review/stocktitan.net) | 3 | 한눈에, 유료 벽 | Seemed like a good service from free tier. But when I subscribed to the silver tier ($19/m), I found out that … |
| 434 | [Trustpilot stocktitan.net](https://www.trustpilot.com/review/stocktitan.net) | 5 | 숫자 정확성, 유료 벽 | The most revolutionary innovation into finance since the Bloomberg terminal. An AI that is able to read news a… |
| 435 | [Trustpilot stocktwits.com](https://www.trustpilot.com/review/stocktwits.com) | 1 | 광고, 한눈에, 화면 구성, 속도 | Stocktwits.com earns a hard one-star rating from me—honestly, why do people even bother with this mess? The co… |
| 436 | [Trustpilot stocktwits.com](https://www.trustpilot.com/review/stocktwits.com) | 5 | 한눈에, 숫자 정확성, 화면 구성, 출처 | Stocktwits is an incredible platform that brings the investing and trading community together in one place! I’… |
| 437 | [Trustpilot stocktwits.com](https://www.trustpilot.com/review/stocktwits.com) | 1 | 광고, 숫자 정확성, 속도 | Message stream not working if you need it most, and with giant delays on every other occasion. What good is a … |
| 438 | [Trustpilot stocktwits.com](https://www.trustpilot.com/review/stocktwits.com) | 1 | 광고, 속도 | There website is trash. Stopped loading and logged me out. Displays ad information before actual stock informa… |
| 439 | [Trustpilot stocktwits.com](https://www.trustpilot.com/review/stocktwits.com) | 1 | 화면 구성, 출처 | I couldn't stand Yahoo! Finance so switched over to StockTwits, because I liked its interface better. I was do… |
| 440 | [Trustpilot stocktwits.com](https://www.trustpilot.com/review/stocktwits.com) | 1 | 광고, 유료 벽 | Stocktwits was always one of the worst stock message forums but now they actually managed to make it even wors… |
| 441 | [Trustpilot stocktwits.com](https://www.trustpilot.com/review/stocktwits.com) | 2 | 광고, 속도 | It crashes constantly from all the ads other wise when it works which is about half the time it is not that ba… |
| 442 | [Trustpilot stocktwits.com](https://www.trustpilot.com/review/stocktwits.com) | 5 | 숫자 정확성, 출처 | I've been a Stocktwits user for over a decade, dating back to my freshman year of college. Like any other soci… |
| 443 | [Trustpilot stockunlock.com](https://www.trustpilot.com/review/stockunlock.com) | 5 | 한눈에, 화면 구성, 유료 벽 | I've tried SO many websites to view stock financial data, analyze my portfolio and holdings, as well as have a… |
| 444 | [Trustpilot tastytrade.com](https://www.trustpilot.com/review/tastytrade.com) | 1 | 숫자 정확성, 화면 구성, 속도 | replying to the reply here - there's nothing wrong with a very basic app that lets you trade without any "feat… |
| 445 | [Trustpilot tastytrade.com](https://www.trustpilot.com/review/tastytrade.com) | 5 | 일정, 화면 구성 | There are a number of things that put TastyTrade at the top of the list of brokerage companies, especially if … |
| 446 | [Trustpilot tastytrade.com](https://www.trustpilot.com/review/tastytrade.com) | 1 | 속도, 출처 | Their chat is incredibly slow. I keep pleading him to respond and he responds at his leisure. His response is … |
| 447 | [Trustpilot tastytrade.com](https://www.trustpilot.com/review/tastytrade.com) | 4 | 한눈에, 화면 구성 | The desktop app is phenomenal! The online trading platform is a bit too busy and confusing for me compared to … |
| 448 | [Trustpilot thestreet.com](https://www.trustpilot.com/review/thestreet.com) | 1 | 광고, 편향, 일정 | I have a free account I don't use. The Street's info does not seem unique, but I was happy to give them more t… |
| 449 | [Trustpilot thinkorswim.com](https://www.trustpilot.com/review/thinkorswim.com) | 1 | 한눈에, 화면 구성 | We call it Think and Sink. While it has good option analysis and ddl exchange with Excel, unless you love thou… |
| 450 | [Trustpilot thinkorswim.com](https://www.trustpilot.com/review/thinkorswim.com) | 1 | 한눈에, 화면 구성 | Think or swim should be called SOS for anyone trying to use it. COMPLETELY non-intuitive/user friendly. The wo… |
| 451 | [Trustpilot thinkorswim.com](https://www.trustpilot.com/review/thinkorswim.com) | 1 | 화면 구성, 속도 | Worst stock trading app. Not intuitive, to busy and crowded, lack tax lots information for all assets classes.… |
| 452 | [Trustpilot thinkorswim.com](https://www.trustpilot.com/review/thinkorswim.com) | 1 | 한눈에, 화면 구성 | The old platform Schwab used was very easy and clear- this is a cluttered mess. Critical info is not visible-h… |
| 453 | [Trustpilot thinkorswim.com](https://www.trustpilot.com/review/thinkorswim.com) | 1 | 속도, 출처 | The Schwab Transition has caused the thinkorswim platform to behave more horribly than usual. fills have becom… |
| 454 | [Trustpilot thinkorswim.com](https://www.trustpilot.com/review/thinkorswim.com) | 1 | 속도, 출처 | Ever since the schwab its been terrible not reliable crashes on trades locked me out on the phone app. Today i… |
| 455 | [Trustpilot tipranks.com](https://www.trustpilot.com/review/tipranks.com) | 2 | 한눈에, 숫자 정확성, 편향, 유료 벽, 속도, 출처 | After a year of using TipRanks, which I actually accidentally subscribed to through a friend's recommendation … |
| 456 | [Trustpilot tipranks.com](https://www.trustpilot.com/review/tipranks.com) | 2 | 광고, 유료 벽, 속도 | I used the free version for a year. Recently I received too many popup adds that were driving me crazy and cau… |
| 457 | [Trustpilot tipranks.com](https://www.trustpilot.com/review/tipranks.com) | 5 | 한눈에, 화면 구성 | Great user interface with easy to digest information that creates an awesome research experience. Quite useful… |
| 458 | [Trustpilot tipranks.com](https://www.trustpilot.com/review/tipranks.com) | 2 | 편향, 유료 벽 | I’ve been using TipRanks for over a year now, and overall I think it’s pretty good. The main issue I’ve had is… |
| 459 | [Trustpilot tipranks.com](https://www.trustpilot.com/review/tipranks.com) | 3 | 일정, 유료 벽 | Tipranks charged my credit card (auto renewal) the day before my yearly subscription was to renew. I have cont… |
| 460 | [Trustpilot tipranks.com](https://www.trustpilot.com/review/tipranks.com) | 1 | 광고, 유료 벽 | 1 year of paid subscription and I can happily cancel this and never look back One of the most common ads you w… |
| 461 | [Trustpilot tradestation.com](https://www.trustpilot.com/review/tradestation.com) | 1 | 숫자 정확성, 출처 | There is plenty of brokers to trust your money with, here is why you shouldn’t trust tradestation I requested … |
| 462 | [Trustpilot tradestation.com](https://www.trustpilot.com/review/tradestation.com) | 5 | 숫자 정확성, 속도 | excellent customer care and swift trading platform with live prices reflecting as expected. No lags or delays.… |
| 463 | [Trustpilot tradingeconomics.com](https://www.trustpilot.com/review/tradingeconomics.com) | 5 | 광고, 한눈에, 숫자 정확성, 유료 벽, 출처 | The data you get from Trading Economics is accurate, often straight from sources, and the site is very clean h… |
| 464 | [Trustpilot tradingview.com](https://www.trustpilot.com/review/tradingview.com) | 2 | 편향, 일정, 화면 구성, 유료 벽, 속도 | Meh. I used to like Tradingview, but their recent restrictions plus price hikes is making me consider moving t… |
| 465 | [Trustpilot tradingview.com](https://www.trustpilot.com/review/tradingview.com) | 1 | 한눈에, 화면 구성, 유료 벽 | I have to say that I am extremely disappointed with the direction TradingView is taking. Whoever is making the… |
| 466 | [Trustpilot tradingview.com](https://www.trustpilot.com/review/tradingview.com) | 1 | 한눈에, 편향, 유료 벽 | Been using the site for almost 10 years. I first started charting directly on my exchange which uses TD's char… |
| 467 | [Trustpilot tradingview.com](https://www.trustpilot.com/review/tradingview.com) | 1 | 유료 벽, 출처 | I've been using this platform since 2020, and over the years, I've accumulated a lot of valuable information o… |
| 468 | [Trustpilot tradingview.com](https://www.trustpilot.com/review/tradingview.com) | 1 | 유료 벽, 속도 | ruined the platform with the 30-drawing limit. TradingView’s latest update is a complete slap in the face to i… |
| 469 | [Trustpilot tradingview.com](https://www.trustpilot.com/review/tradingview.com) | 1 | 유료 벽, 출처 | Trading View has become nothing but a greedy, money-hungry platform. Deliberately restricting essential featur… |
| 470 | [Trustpilot tradingview.com](https://www.trustpilot.com/review/tradingview.com) | 1 | 일정, 유료 벽 | It used to be great, but now it has become a money-grab app. I can't even make drawings without them saying I … |
| 471 | [Trustpilot tradingview.com](https://www.trustpilot.com/review/tradingview.com) | 1 | 유료 벽 | I was on TV since i start trading and everything was fine and enough on free version as i ‘m beginner, and now… |
| 472 | [Trustpilot tradingview.com](https://www.trustpilot.com/review/tradingview.com) | 1 | 유료 벽 | ’ve used TradingView for over 10 years, and the recent updates and paywalls are a real letdown from what used … |
| 473 | [Trustpilot tradingview.com](https://www.trustpilot.com/review/tradingview.com) | 1 | 출처 | We are totally disappointed at the level of greed TradingView has reached. Currently searching for an alternat… |
| 474 | [Trustpilot tradingview.com](https://www.trustpilot.com/review/tradingview.com) | 1 | 유료 벽 | GREED is - mental - why on earth they limit a - maximum - 30 drawing and max 2 indicators - sorry for your los… |
| 475 | [Trustpilot tradingview.com](https://www.trustpilot.com/review/tradingview.com) | 1 | 숫자 정확성 | I have been using trading view since 2024 ,my experience was great until the last last update came and now the… |
| 476 | [Trustpilot trendspider.com](https://www.trustpilot.com/review/trendspider.com) | 5 | 한눈에, 숫자 정확성, 출처 | I've had a great experience with TrendSpider, and I especially want to recognize Justin from their Customer Su… |
| 477 | [Trustpilot webull.com](https://www.trustpilot.com/review/webull.com) | 5 | 한눈에, 화면 구성, 출처 | How incredibly intelligent Webull designed its system, easy to understand and layout very well done, millions … |
| 478 | [Trustpilot webull.com](https://www.trustpilot.com/review/webull.com) | 1 | 숫자 정확성, 속도, 출처 | TOTAL SCAM AND FRAUD ACTIVITIES! The platform has been consistently unreliable in my use. It lags badly, quote… |
| 479 | [Trustpilot webull.com](https://www.trustpilot.com/review/webull.com) | 1 | 숫자 정확성, 유료 벽 | I just got off the phone with one of your representatives. He informed me that Webull operates on a 15-minute … |
| 480 | [Trustpilot webull.com](https://www.trustpilot.com/review/webull.com) | 1 | 한눈에, 출처 | They froze my account for several months for no reason blocking me from closing it or withdrawing my money. At… |
| 481 | [Trustpilot wsj.com](https://www.trustpilot.com/review/wsj.com) | 1 | 숫자 정확성, 유료 벽, 출처 | I subscribed to the Wall Street Journal print edition — and from the very beginning, I never received the corr… |
| 482 | [Trustpilot wsj.com](https://www.trustpilot.com/review/wsj.com) | 1 | 유료 벽, 출처 | Start reporting the real news. Allowing this current administration to completely act like the clowns they are… |
| 483 | [Trustpilot wsj.com](https://www.trustpilot.com/review/wsj.com) | 5 | 편향, 유료 벽 | Wall Street Journal consistently rates as moderate for news--meaning there's no bias. "Just the facts" is a tr… |
| 484 | [Trustpilot wsj.com](https://www.trustpilot.com/review/wsj.com) | 1 | 편향, 유료 벽 | It’s a very biased news outlet with heavy negative opinions against the current administration. It really make… |
| 485 | [Trustpilot wsj.com](https://www.trustpilot.com/review/wsj.com) | 3 | 편향, 출처 | I find the reviews interesting in that they span opinions from too far "left" to "controlled by the Pentagon" … |
| 486 | [Trustpilot wsj.com](https://www.trustpilot.com/review/wsj.com) | 2 | 편향, 유료 벽 | WIFE AND/OR I SUBSCRIBED FOR FORTY YEARS. ALTHOUGH THEY ARE STILL CONSERVATIVE-LEANING, IT IS QUITE OBVIOUS TH… |
| 487 | [Trustpilot wsj.com](https://www.trustpilot.com/review/wsj.com) | 1 | 편향, 유료 벽 | Too much MarketWatch clickbait -- why pay for a WSJ.com subscription and get inundated with another sites clic… |
| 488 | [Trustpilot wsj.com](https://www.trustpilot.com/review/wsj.com) | 1 | 한눈에, 유료 벽 | Absolutely horrible company! They baited me in with a small fee to read an article and unknowingly I signed up… |
| 489 | [Trustpilot ycharts.com](https://www.trustpilot.com/review/ycharts.com) | 5 | 유료 벽, 속도, 출처 | I am currently a student who has recently slowly built up an interest in investing with a plan to do this for … |
| 490 | [Trustpilot zacks.com](https://www.trustpilot.com/review/zacks.com) | 5 | 한눈에, 유료 벽, 출처 | I've gotten an amazing return utilizing Zacks Lifetime Ultimate service. I actually got my start investing ove… |
| 491 | [Trustpilot zacks.com](https://www.trustpilot.com/review/zacks.com) | 1 | 숫자 정확성, 일정, 속도 | Earnings Dates are always wrong. When I email them to correct, they are slow to respond. Have moved on to anot… |
| 492 | [Trustpilot zacks.com](https://www.trustpilot.com/review/zacks.com) | 1 | 광고, 유료 벽 | Scamer!!! False advertise. You click free version but get charged for premium anyway |
| 493 | [Trustpilot zacks.com](https://www.trustpilot.com/review/zacks.com) | 5 | 한눈에, 출처 | zacks.com is my most important source for information about stocks. My use of the zacks site has significantly… |
| 494 | [Trustpilot zacks.com](https://www.trustpilot.com/review/zacks.com) | 5 | 일정, 유료 벽 | Leveraging Zacks Rank has increased my results significantly the last 2 years, especially when focusing on eit… |
| 495 | [Trustpilot zacks.com](https://www.trustpilot.com/review/zacks.com) | 5 | 화면 구성, 유료 벽 | Zacks offers so many ways to easily navigate through thousands of stocks and take notice of important market c… |
| 496 | [Trustpilot zacks.com](https://www.trustpilot.com/review/zacks.com) | 5 | 화면 구성, 유료 벽 | Great site. Easy to navigate. An abundance of useful understandable information. Constant updating. My only ho… |
| 497 | [Trustpilot zacks.com](https://www.trustpilot.com/review/zacks.com) | 5 | 숫자 정확성, 편향 | Zacks helps make sense of what is happening in the market. The service provides real-time signals about what t… |
| 498 | [Trustpilot zacks.com](https://www.trustpilot.com/review/zacks.com) | 5 | 편향, 유료 벽 | Having a Zacks Ultimate subscription has been very beneficial. I really enjoy reading the various advisors rec… |
| 499 | [Trustpilot zacks.com](https://www.trustpilot.com/review/zacks.com) | 2 | 편향, 유료 벽 | Zacks creates ambitions that are not fulfilled. I subscribed to Zacks to get in depth information on a number … |
| 500 | [Trustpilot zacks.com](https://www.trustpilot.com/review/zacks.com) | 5 | 한눈에, 유료 벽 | I sold a property this year and wanted to invest the money from it, but was intimidated because I'd never done… |
