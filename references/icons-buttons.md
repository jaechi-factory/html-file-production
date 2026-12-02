# Lucide 아이콘·버튼 규격

T20 독립 준비 단계 · 기준 대조일 2026-10-12 KST. 웹/React 공식 가이드와 제공된 [보존 원문](../state/implementation/T20/public-sources.txt)을 읽어 정리한 규격이며 새 조회·패키지 설치·제품 구현은 없다. [DESIGN](../DESIGN.md)과 제품 규격을 먼저 적용한다.
입력은 [T05 수락](../state/tickets/T05/acceptance.md), [T19 독립 단계 수락](../state/implementation/T19/reference-handoff/acceptance.md), [같은 합성 패킷](design-reference-example.md)이다. 원래 T05·T19 전체 선행은 유지하며 이 문서로 T19/T20 전체 Done을 선언하지 않는다.

## 공식 사실과 팀 선택

| 출처·보존본 위치 | 공식 사실 / 적용 경계 |
|---|---|
| [Lucide design principles](https://lucide.dev/contribute/icons/design-principles) §1–2, 원문 L85–107 | 원본 캔버스 24×24px, stroke와 캔버스 edge 사이 최소 1px safe zone. 24는 내부 여백을 포함한 전체 크기이며 실제 그림 크기는 모양마다 다름 |
| [Lucide React sizing](https://lucide.dev/guide/react/basics/sizing) L84–105 | 기본 SVG 표시 크기 24×24px. React `size` 또는 CSS `width`/`height`로 전체 SVG 크기를 조절 |
| [Apple UI Design Dos and Don’ts](https://developer.apple.com/design/tips/) Hit Targets L150–156 | 터치 control 최소 44×44pt 안내. Apple 플랫폼의 point 단위를 그대로 기록 |
| [Android Touch target size](https://support.google.com/accessibility/android/answer/7101858) L19, L36–38 | 터치 target 최소 48×48dp 권장. 보이는 아이콘과 입력에 반응하는 영역은 다를 수 있음 |
| 팀 제안 / T19 J2와 이 문서의 조건부 예시 | 웹 button hit area 최소 48×48 CSS px, 24px SVG를 48px 버튼 중앙에 배치, 아이콘↔텍스트 gap 8px. Lucide/Apple의 원문 수치가 아니며 제품별 채택 근거·값 기록 필요 |

공식 원문은 문서 기준이며 설치된 upstream SVG의 검증 증거가 아니다. 실제품의 package 이름·exact version pin·아이콘 이름·upstream 원본 위치/hash는 선택 시 확정한다(현재 미확정·설치 미수행). 다른 framework API는 추측하지 않고 해당 공식 가이드를 확인한다. 보존본 hash는 [작업 보고](../state/tickets/T20/implementation-report.md)에 기록한다.
CSS px·pt·dp·물리 픽셀은 별도 단위다. 44pt/48dp를 CSS px에 대입하거나 DP/DPR로 단순 환산하지 않는다. 제품 QA는 CSS viewport·DPR·zoom·텍스트 배율과 native 측정 단위를 각각 기록한다.

## 캔버스·버튼 상자·정렬

- 원본 `viewBox="0 0 24 24"`, path 등 geometry·stroke 속성과 내부 여백을 보존한다. 도형 bounding box를 24px로 키우거나 viewBox 축소·crop·경로 재작성으로 꽉 채우지 않는다. safe zone은 원본 24px 설계 기준이며 SVG를 키우고 줄일 때 함께 비례한다.
- 웹 표시 크기는 전체 SVG에 준다. React `size={24}` 또는 CSS `width:24px; height:24px` 예시는 캔버스 크기이며 그림의 가로·세로를 강제하는 값이 아니다. 실제 제품에서는 두 설정이 충돌하지 않게 한다.
- hit area는 별도 native `button`의 box로 만든다. SVG padding/캔버스 수정이나 바깥 margin으로 target을 만들지 않는다. button padding·min-width/min-height·box-sizing으로 확보하고 실제 클릭 rect·겹침을 측정한다.
- 조건부 팀 예시: `button`은 `box-sizing:border-box; min-width:48px; min-height:48px; display:inline-flex; align-items:center; justify-content:center; gap:8px`, 자식 SVG는 `24×24 CSS px; flex-shrink:0`으로 둔다. 24/48 중심 정렬·8px 간격은 팀 예시이고 공식 Lucide 레이아웃 규칙이 아니다.
- T19의 텍스트 버튼 J2(너비 100%, 최소 48×48 CSS px, padding 12px 16px)·J3 focus·J4 높이 확장은 그대로다. 아이콘을 채택하면 버튼 안 SVG/라벨 묶음을 정렬하고, 긴 글에도 높이를 늘려 이름·초점이 잘리지 않게 한다. 8px 아이콘↔라벨 gap은 기존 16px radio↔라벨 간격을 대체하지 않는다.

| 설명용 변형 | 원본 SVG / 버튼 영역 | 예상 판정과 이유 — 모두 미실행 |
|---|---|---|
| 정상 SVG | 원본 viewBox·경로·safe zone 보존, SVG 24px / 별도 button 최소 48×48 CSS px 팀안 채택 | 예상 적합: 캔버스와 hit area 분리. 실제 path 대조·rect·이름·상태 확인 전 PASS 아님 |
| crop | 도형에 맞춰 viewBox를 줄이거나 clip으로 내부 여백 제거 / button 크기와 무관 | 예상 부적합: 원본 비례·safe zone 훼손 및 stroke 잘림 위험 |
| 도형 확대 | viewBox는 그대로 두고 path/내부 도형만 24px 꽉 차게 확대 / button 크기와 무관 | 예상 부적합: 원본 geometry·시각 무게·내부 여백 훼손 |
| small hit area | 원본 SVG 24px 유지 / button도 24×24 CSS px, 밖에 margin만 추가 | 48px 팀안을 채택한 제품에는 예상 부적합: 보이는 여백만 늘고 누를 수 있는 box는 작음 |

## 의미·접근성·버튼 상태

아래는 팀의 웹 구현·QA 계약이며 Lucide 원문에서 추출한 API/접근성 보장 주장이 아니다. 실제 제품 채택과 실행 증거가 필요하다.

| 항목 | 역할과 기대 동작 |
|---|---|
| native button / 이름 | 행동은 `<button>` 사용, form 제출 여부에 맞춰 `type` 명시. 텍스트 버튼은 보이는 라벨을 이름으로 제공. icon-only는 목적을 설명하는 `aria-label` 또는 `aria-labelledby` 필요; 아이콘 파일명·tooltip만으로 이름을 대신하지 않음 |
| 장식 SVG | 버튼의 이름이 이미 있으면 SVG에 `aria-hidden="true"`, SVG를 별도 탭 대상으로 만들지 않음. icon-only도 이름은 button에 두고 중복 낭독 방지 |
| default | 수행할 행동과 가능 상태를 표현. T19 주요 버튼은 P3 기본색, 보조 버튼은 P1, 라벨은 T3 유지; 색만으로 의미를 전달하지 않음 |
| hover | 포인터가 올라왔다는 피드백. 활성 버튼의 hover 토큰을 사용하며 터치에서 hover만으로 필수 정보·행동을 제공하지 않음 |
| pressed | 누르는 동안의 일시 피드백(`:active` 등), 성공/완료와 구분. `aria-pressed`는 지속적인 toggle 상태가 있는 버튼에만 사용; T19 단일 선택은 native radio의 checked로 유지 |
| disabled | native `disabled`로 활성화와 일반 Tab 진입을 막고 이유를 인접 텍스트/상태 안내로 제공. 회색·`aria-disabled`만으로 실행 차단을 대신하지 않음. T19 S2는 중복 요청도 제어하고 종료 시 상태에 맞게 해제 |
| focus-visible | 키보드 위치가 보이도록 초점 표시 유지. T19 J3의 2px outline·offset 2px 예시를 사용하고 잘림/가림·대비는 실측; 단순 outline 제거 금지 |
| keyboard | 활성 button은 Tab/Shift+Tab으로 이동, Enter/Space로 한 번 활성화. native 동작과 중복된 key handler로 두 번 실행하지 않음. radio는 그룹의 화살표/Space 동작 유지; 단계 전환 초점은 T19 상태표를 따름 |

## T19 R/S와 T21 케이스 연결

`weekend-choice-reference-1`의 R1~R5·S0~S5·P/T/J·V1~V4를 사용한다. 현재 T19는 **아이콘 없음**이므로 아이콘 검사는 N/A(미채택), 조건부 예시는 예상/미실행이다. 새 버튼·모달·앱·아이콘 경로를 만들지 않는다.
아래 QA ID는 [T21 계약의 기존 케이스](design-qa.md)이며 저장/모달 템플릿을 T19에 그대로 추가하지 않는다. 담당자는 같은 R/S·fixture로 치환하고 사례별 사전조건·기대값·환경을 기록한다. 모든 실제 결과/스크린샷/보조기술·실기기 증거는 현재 없음이다.

| T19 요구·상태 / 유지할 기준 | T21 case ID / 예상 결과(미실행) |
|---|---|
| R1·R2·R5 / S0, J2/J3 | QA-08·QA-09·QA-10: 라벨/이름·native radio/버튼·키보드·초점, 미선택 진행 금지. 아이콘 채택 시 QA-17에 위 정상/오류 변형 대조 추가 |
| R3·R5 / S1, J2/J3 | QA-02·QA-08·QA-09: ‘조건 바꾸기’/‘나중에 고르기’ 텍스트와 행동 유지. 가짜 후보·자동 조건 완화 없음 |
| R1·R2 / S2, P2/J3 | QA-03·QA-09·QA-10: ‘추천 확인 중’ disabled·상태 안내·중복 요청 차단, 실제 결과 전이 전 성공 표시 없음 |
| R1·R2·R5 / S3, P4/J3 | QA-04·QA-08·QA-09: 입력/조건 보존, ‘다시 불러오기’는 외부 효과 없는 안전한 조회만. 불확실한 제출/외부 효과는 재전송하지 않고 조회·확인 후 남은 일만 진행(no replay) |
| R2·R4·R5 / S4, P5/J3 | QA-06·QA-08·QA-09: 선택 결과만 안내, 조건이 실제 변경되면 기존 선택/완료 해제. 예약·저장 완료를 약속하거나 재진입 시 제출 재전송 금지 |
| R1~R5 / S5, T3/J4 | QA-07·QA-13·QA-14·QA-16: 긴 한국어·200% 글자·320 CSS px에서 의미/CTA·높이 확장 보존. 아이콘 채택 시 QA-17의 정렬/8px 채택값·hit area도 측정 |

## 검증·인계 경계

인계 필드: sourceURL·원문 절/hash·기준일 → package/version·upstream SVG 위치/hash(미정 사유) → R/S·시각 size·hit area·gap·정렬·상태별 토큰·제품 채택 → QA case·환경·예상값/실제값·증거·review 상태. 팀 선택과 공식 사실을 별도 기록한다.
이번 최소 검증은 숫자/단위·원문/팀 선택·상태/이름/키보드·R/S/case·no replay·링크/hash를 한 묶음으로 대조하는 것이다. dev/code N/A(규격 문서만); 제품 화면/상호작용 QA 미실행. 문서 검사로 제품 PASS를 만들지 않는다.
독립 reviewer가 현재 hash의 plan 단위/범위·design 여백/상태/이름·dev 경계의 원본 보존 규칙·QA 기대를 판단하고 coordinator가 수락한다. 단위/캔버스 혼동 등 blocker 해소 전 관련 인계는 보류하며 worker 자체 검증은 독립 수락이 아니다.
T21/T16의 남은 일은 실제 제품 채택·버전/원본 pin·diff·동일 상태 화면·rect/대비·키보드/보조기술·필수 실기기 관측이다. source/환경이 바뀌면 영향받은 검사만 갱신한다. 미확인 외부 효과는 재전송하지 않으며 원래 T19 전체 선행을 유지한다.


## V6 HTML 필터 적용 — 2026-10-12

HTML 제작 스킬 진입점과 원칙 정본은 인터랙티브 컨트롤 작업에서 이 계약을 읽는다. 수정 범위의 원본 viewBox/path·safe zone, 별도 hit area, 내부 inset·텍스트 간격, 이름·focus·keyboard를 수락 기준으로 삼는다.

`docs/team-workflow.html`의 두 native select는 Lucide chevron-down 원본 `viewBox="0 0 24 24"`, `path d="m6 9 6 6 6-6"`, stroke 2/round를 유지한다. SVG 표시 24px, 오른쪽 inset 16px, 텍스트 padding-right 56px, select min-height 48px은 이 화면의 채택값이다. 장식 SVG는 aria-hidden/focusable=false/pointer-events:none으로 두고 Tab·화살표 키는 native select에 맡긴다. `tests/test_html_controls.py`는 이 두 필터의 소스와 crop·확대·간격·hit area·초점·키보드 훼손 fixture를 대조한다. 정적 통과는 실제 렌더·키보드·보조기술 관측의 대체물이 아니다.
