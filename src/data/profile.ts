export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 이미지 경로 */
  image: string;
};

export type LinkItem = {
  /** 클릭 수 집계 키이자 /go/[id] 주소. 배포 후에는 바꾸지 마세요. */
  id: string;
  title: string;
  url: string;
};

export const profile: Profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  image: "/profile.svg",
};

// TODO: 보여주기용 더미 값입니다. 실제 링크로 교체하세요.
export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/" },
  { id: "blog", title: "Blog", url: "https://velog.io/" },
];
