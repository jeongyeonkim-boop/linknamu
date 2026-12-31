import Image from "next/image";
import type { Profile } from "@/data/profile";

export function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.image}
        alt={`${profile.name} 프로필 사진`}
        width={160}
        height={160}
        loading="eager"
        className="size-40 rounded-full object-cover shadow-md"
      />
      <h1 className="mt-6 text-2xl font-bold">{profile.name}</h1>
      <p className="mt-2 text-muted">{profile.bio}</p>
    </header>
  );
}
