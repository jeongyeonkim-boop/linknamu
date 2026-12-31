# 링크나무

내 모든 링크를 한 페이지에 모아 두고, 하나의 URL로 공유하는 서비스.

## 실행

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인합니다.

## 내용 수정

- 프로필과 링크: `src/data/profile.ts`
- 프로필 사진: `public/`에 이미지를 넣고 `profile.image` 경로 변경

## 클릭 수 집계

`.env.example`을 `.env.local`로 복사하고 MongoDB Atlas 연결 문자열을 `MONGODB_URI`에 넣습니다.
링크 카드는 `/go/[id]`를 거쳐 이동하며, `clicks` 컬렉션에 `{ _id: 링크 id, count, lastClickedAt }`로 저장됩니다.
`MONGODB_URI`가 없으면 이동은 되지만 기록되지 않습니다.

Vercel에 배포할 때는 프로젝트 환경 변수에 같은 값을 등록합니다.
