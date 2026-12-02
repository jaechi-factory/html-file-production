# Ben Design System — Color Tokens

2026-06-16 BDS 보존본에서 옮긴 토큰이에요. 값은 바꾸지 말고, 이 파일 밖의 임의 색은 만들지 않아요.

```css
:root {
  --grey-50:#F9FAFB; --grey-100:#F2F4F6; --grey-200:#E5E8EB; --grey-300:#D1D6DB; --grey-400:#B0B8C1; --grey-500:#8B95A1; --grey-600:#6B7684; --grey-700:#4E5968; --grey-800:#333D4B; --grey-900:#191F28;
  --blue-50:#E8F3FF; --blue-100:#C9E2FF; --blue-200:#90C2FF; --blue-300:#64A8FF; --blue-400:#4593FC; --blue-500:#3182F6; --blue-600:#2272EB; --blue-700:#1B64DA; --blue-800:#1957C2; --blue-900:#194AA6;
  --red-50:#FFEEEE; --red-100:#FFD4D6; --red-200:#FEAFB4; --red-300:#FB8890; --red-400:#F66570; --red-500:#F04452; --red-600:#E42939; --red-700:#D22030; --red-800:#BC1B2A; --red-900:#A51926;
  --orange-50:#FFF3E0; --orange-100:#FFE0B0; --orange-200:#FFCD80; --orange-300:#FFBD51; --orange-400:#FFA927; --orange-500:#FE9800; --orange-600:#FB8800; --orange-700:#F57800; --orange-800:#ED6700; --orange-900:#E45600;
  --yellow-50:#FFF9E7; --yellow-100:#FFEFBF; --yellow-200:#FFE69B; --yellow-300:#FFDD78; --yellow-400:#FFD158; --yellow-500:#FFC342; --yellow-600:#FFB331; --yellow-700:#FAA131; --yellow-800:#EE8F11; --yellow-900:#DD7D02;
  --green-50:#F0FAF6; --green-100:#AEEFD5; --green-200:#76E4B8; --green-300:#3FD599; --green-400:#15C47E; --green-500:#03B26C; --green-600:#02A262; --green-700:#029359; --green-800:#028450; --green-900:#027648;
  --teal-50:#EDF8F8; --teal-100:#BCE9E9; --teal-200:#89D8D8; --teal-300:#58C7C7; --teal-400:#30B6B6; --teal-500:#18A5A5; --teal-600:#109595; --teal-700:#0C8585; --teal-800:#097575; --teal-900:#076565;
  --purple-50:#F9F0FC; --purple-100:#EDCCF8; --purple-200:#DA9BEF; --purple-300:#C770E4; --purple-400:#B44BD7; --purple-500:#A234C7; --purple-600:#9128B4; --purple-700:#8222A2; --purple-800:#73228E; --purple-900:#65237B;
  --grey-opacity-50:rgba(0, 23, 51, 0.02); --grey-opacity-100:rgba(2, 32, 71, 0.05); --grey-opacity-200:rgba(0, 27, 55, 0.1); --grey-opacity-300:rgba(0, 29, 58, 0.18); --grey-opacity-400:rgba(0, 25, 54, 0.31); --grey-opacity-500:rgba(3, 24, 50, 0.46); --grey-opacity-600:rgba(0, 19, 43, 0.58); --grey-opacity-700:rgba(3, 18, 40, 0.7); --grey-opacity-800:rgba(0, 12, 30, 0.8); --grey-opacity-900:rgba(2, 9, 19, 0.91);
  --shadow-weak:0px 1px 4px 0px rgba(0, 0, 0, 0.05); --shadow-medium:0px 2px 10px 0px rgba(0, 0, 0, 0.1); --shadow-strong:0px 4px 20px 0px rgba(0, 0, 0, 0.15);
}
```

일반 HTML 리포트의 고정 시맨틱 매핑은 정본 메모리를 따라요: 제목 `grey/900`, 본문 `grey/800`, 보조 `grey/600~700`, 패널 `grey/50~100`, 보더 `grey/200`, 기본 액센트 `blue/500`(hover `blue/600`, pressed `blue/700`, 약한 배경 `blue/50`), 성공 `green/500`, 위험 `red/500`, 경고는 읽기 대비가 확보된 `yellow/600~800`이에요.
