export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  link: string;
}

export interface Release {
  version: string;
  date: string;
  description: string;
  link: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  source: string;
  link: string;
}

export enum FeedType {
  BLOG = 'BLOG',
  RELEASES = 'RELEASES',
  NEWS = 'NEWS'
}