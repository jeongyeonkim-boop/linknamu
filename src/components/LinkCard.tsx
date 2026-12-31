import type { LinkItem } from "@/data/profile";

export function LinkCard({ link }: { link: LinkItem }) {
  return (
    // /go는 Route Handler라서 next/link 대신 <a>를 사용합니다.
    <a
      href={`/go/${link.id}`}
      target="_blank"
      rel="noopener"
      className="flex min-h-14 w-full items-center justify-center rounded-2xl border border-border bg-card px-5 py-4 text-center font-medium shadow-sm transition hover:border-accent hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {link.title}
    </a>
  );
}
