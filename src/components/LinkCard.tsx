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
      className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-indigo-500"
    >
      <span className="min-w-0">
        <span className="block truncate font-semibold text-gray-900 dark:text-gray-100">
          {link.title}
        </span>
        {link.category && (
          <span className="mt-0.5 block text-xs text-gray-500 dark:text-gray-400">
            {link.category}
          </span>
        )}
      </span>
      <span
        aria-hidden
        className="shrink-0 text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-indigo-500"
      >
        →
      </span>
    </a>
  );
}
