import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto flex w-full max-w-md flex-col px-7 pb-20 pt-8 sm:px-6">
        <div className="flex justify-end">
          <ThemeToggle />
        </div>

        {/* 상단: 원형 프로필 사진 · 이름 · 한 줄 소개 */}
        <div className="mt-10">
          <ProfileHeader
            name={profile.name}
            bio={profile.bio}
            avatarUrl={profile.avatarUrl}
          />
        </div>

        {/* 하단: 링크 카드 세로 배치 */}
        <section aria-label="링크 목록" className="mt-12 flex flex-col gap-5">
          {profile.links.map((link) => (
            <LinkCard key={link.id} link={link} />
          ))}
        </section>
      </div>
    </main>
  );
}
