# Ben Design System — Preserved Reference

이 디렉터리는 삭제된 sprint 실행 산출물의 BDS 토큰을 보존한 fallback이에요. 기존 메모리 정본을 먼저 읽고, 그 메모리가 가리킨 옛 DS 파일이 없을 때만 이 사본을 사용해요. 구형 `sprint` 스킬을 다시 설치하거나 활성화하지 않아요.

## 공통 계약

- 토큰 밖의 임의 색·폰트·장식은 QA 실패예요.
- HTML 리포트는 흰 바탕, 최대 폭 880px 중앙 정렬, 본문 `t5`, 가로 스크롤 없음이에요.
- 결론 블록, 비교, 카드 목록, 문제 목록, 단계 흐름, kicker만 목적에 맞게 조합해요.
- 사용자 지정 디자인 시스템이 있으면 그 지정이 BDS보다 우선해요.

## 보존 범위

- [colors.md](colors.md): 9개 색상 그룹의 50~900 스케일, greyOpacity, 그림자
- [typography.md](typography.md): Pretendard, `t1~t7`, 행간과 굵기

원본은 `~/projects/_shared/artifacts/codex-app/skill-retirement-20260907-140401/claude-sprint/runs/2026-06-16-recipick-design/ds/`에 보존돼 있어요. 이 fallback의 값과 원본이 다르면 원본을 확인해 차이를 보고하고 임의 수정하지 않아요.
