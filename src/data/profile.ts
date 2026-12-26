import type { Profile } from "@/types/profile";

// 메인 페이지에 표시할 더미 데이터입니다. 실제 내용은 나중에 채웁니다.
export const profile: Profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  avatarUrl: "/avatar.svg",
  links: [
    {
      id: "github",
      title: "GitHub",
      url: "https://github.com/example",
      category: "개발",
    },
    {
      id: "linkedin",
      title: "LinkedIn",
      url: "https://www.linkedin.com/in/example",
      category: "커리어",
    },
    {
      id: "blog",
      title: "Blog",
      url: "https://example.com/blog",
      category: "블로그",
    },
  ],
};
