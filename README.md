# 옐리노트 (YELLI NOTE) — 구 주소 (`/sequence/`) 리다이렉트

옐리노트 공개 웹은 루트 도메인으로 이전했습니다.

- 새 주소: **https://wellness-yoga-association.github.io/**
- 새 저장소: https://github.com/wellness-yoga-association/wellness-yoga-association.github.io

이 저장소(`wellness-yoga-association/sequence`)는 예전 주소로 들어오는 방문자를 새 주소로 보내기 위한 안내 페이지만 둡니다.

| 파일 | 역할 |
| --- | --- |
| `index.html` | `meta refresh` + `location.replace`로 새 주소로 즉시 이동하는 안내 페이지 |
| `sw.js` | 예전 서비스 워커 — 남아 있던 캐시를 모두 지우고 등록을 해제한 뒤 새 주소로 보냄 |
| 그 밖의 파일 | 이전 배포본의 아이콘·그림 (리다이렉트 페이지만으로는 쓰지 않음) |

앱 본체의 소스와 업데이트는 새 저장소에서 합니다.
