export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로 또는 외부 URL (외부 호스트는 next.config.ts에 등록) */
  image: string;
};

export type LinkItem = {
  /** 클릭 수 집계 키이자 /go/[id] 주소. 배포 후에는 바꾸지 마세요. */
  id: string;
  title: string;
  url: string;
};

export const profile: Profile = {
  name: "김개발",
  bio: "풀스택 개발자 : 요즘에는 개발에 관심이 많아요",
  image: "https://placehold.co/320x320/orange/white/png",
};

// TODO: 보여주기용 더미 값입니다. 실제 링크로 교체하세요.
export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/" },
  { id: "blog", title: "Blog", url: "https://velog.io/" },
];
