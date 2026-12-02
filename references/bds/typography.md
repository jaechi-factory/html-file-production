# Ben Design System — Typography Tokens

2026-06-16 BDS 보존본의 실제 textStyle 값이에요. 문서 라벨의 140/160% 표기가 아니라 아래 1.5/1.65를 사용해요.

```css
:root {
  --font-sans:"Pretendard Variable", Pretendard, -apple-system, system-ui, sans-serif;
  --t1:30px; --t2:26px; --t3:22px; --t4:20px;
  --t5:17px; --t6:15px; --t7:13px;
  --lh-title:1.5; --lh-body:1.65;
  --fw-light:300; --fw-regular:400; --fw-medium:500; --fw-bold:700;
}
```

`t1~t4`는 제목, `t5~t7`은 본문이에요. 일반 리포트 본문은 `t5`를 기본으로 둬요.
