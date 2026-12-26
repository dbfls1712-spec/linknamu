export interface LinkItem {
  id: string;
  title: string;
  url: string;
  /** SNS · 블로그 등 분류용 (선택) */
  category?: string;
}

export interface Profile {
  name: string;
  bio: string;
  /** 프로필 사진 URL (없으면 이니셜 표시) */
  avatarUrl?: string;
  links: LinkItem[];
}
