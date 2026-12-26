"use client";

import type { LinkItem } from "@/types/profile";

type Props = { link: LinkItem };

export default function LinkCard({ link }: Props) {
  // 클릭 기록은 실패해도 링크 이동을 막지 않는다. keepalive로 페이지 이동 중에도 전송된다.
  const handleClick = () => {
    fetch("/api/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ linkId: link.id }),
      keepalive: true,
    }).catch(() => {});
  };

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      data-link-id={link.id}
      onClick={handleClick}
      className="group flex w-full items-center justify-between gap-3 rounded-3xl border border-white/60 bg-white/50 px-6 py-5 text-left shadow-[0_8px_30px_rgba(120,90,40,0.08)] backdrop-blur-md transition duration-300 hover:bg-white/70 hover:shadow-[0_12px_36px_rgba(120,90,40,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-white/10 dark:bg-white/5 dark:shadow-none dark:hover:bg-white/10"
    >
      <span className="min-w-0">
        <span className="block truncate font-semibold text-stone-900 dark:text-gray-100">
          {link.title}
        </span>
        {link.category && (
          <span className="mt-0.5 block text-xs text-stone-500 dark:text-gray-400">
            {link.category}
          </span>
        )}
      </span>
      <span
        aria-hidden
        className="shrink-0 text-stone-400 transition group-hover:translate-x-0.5 group-hover:text-emerald-600 dark:group-hover:text-emerald-400"
      >
        →
      </span>
    </a>
  );
}
