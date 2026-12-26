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
          className="h-24 w-24 rounded-full object-cover ring-2 ring-gray-200 dark:ring-gray-700 sm:h-28 sm:w-28"
        />
      ) : (
        <div
          aria-label={`${name} 프로필 사진`}
          className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 text-3xl font-bold text-white ring-2 ring-gray-200 dark:ring-gray-700 sm:h-28 sm:w-28"
        >
          {name.charAt(0)}
        </div>
      )}

      <h1 className="mt-4 text-xl font-bold text-gray-900 dark:text-gray-100 sm:text-2xl">
        {name}
      </h1>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{bio}</p>
    </header>
  );
}
