"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/types/profile";

type Props = { links: LinkItem[] };

// 페이지가 열리면 모든 링크의 클릭 수를 한 번에 받아오고, 카드를 누르면 로컬 값을 1 올린다.
export default function LinkList({ links }: Props) {
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    let cancelled = false;

    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((data: { counts: Record<string, number> }) => {
        if (!cancelled) setCounts(data.counts);
      })
      .catch(() => {
        // 실패하면 0회 표시를 그대로 둔다.
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleClick = (linkId: string) => {
    setCounts((prev) => ({ ...prev, [linkId]: (prev[linkId] ?? 0) + 1 }));
  };

  return (
    <>
      {links.map((link) => (
        <LinkCard
          key={link.id}
          link={link}
          count={counts[link.id] ?? 0}
          onClick={() => handleClick(link.id)}
        />
      ))}
    </>
  );
}
