import type { Profile } from "@/types/profile";

type Props = Pick<Profile, "name" | "bio" | "avatarUrl">;

export default function ProfileHeader({ name, bio, avatarUrl }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatarUrl}
          alt={`${name} 프로필 사진`}
          className="h-28 w-28 rounded-full object-cover ring-4 ring-white/80 shadow-[0_12px_30px_-8px_rgba(120,90,40,0.35)] dark:ring-white/10 sm:h-32 sm:w-32"
        />
      ) : (
        <div
          aria-label={`${name} 프로필 사진`}
          className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-emerald-400 text-3xl font-bold text-white ring-4 ring-white/80 shadow-[0_12px_30px_-8px_rgba(120,90,40,0.35)] dark:ring-white/10 sm:h-32 sm:w-32"
        >
          {name.charAt(0)}
        </div>
      )}

      <h1 className="mt-6 text-xl font-bold tracking-tight text-stone-900 dark:text-gray-100 sm:text-2xl">
        {name}
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-gray-400">
        {bio}
      </p>
    </header>
  );
}
