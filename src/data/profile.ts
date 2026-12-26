import type { Profile } from "@/types/profile";

// 메인 페이지에 표시할 더미 데이터입니다. 실제 내용은 나중에 채웁니다.
export const profile: Profile = {
  name: "RINI",
  bio: "풀스택 개발자: 요즘에는 AI개발에 관심이 많아요",
  avatarUrl: "/1.jpg",
  links: [
    {
      id: "github",
      title: "🐙 깃허브",
      url: "https://github.com/dbfls1712-spec/",
      category: "개발",
    },
    {
      id: "blog",
      title: "📝 블로그",
      url: "https://rin-health-research-lab.effervescentgala2.chatgpt.site/",
      category: "블로그",
    },
    {
      id: "email",
      title: "📧 이메일",
      url: "mailto:dbfls1712@gmail.com",
      category: "연락",
    },
  ],
};
