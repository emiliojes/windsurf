export interface BlogPost {
  id: number;
  title: string;
  summary: string;
  thumbnail: string;
}

export interface FeaturedPost extends BlogPost {
  content?: string;
}
