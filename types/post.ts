export type Post = {
  title: string;
  slug: {
    current: string;
  };
  excerpt: string;
  publishedAt: string;
  author: {
    name: string;
  };
  categories: {
    title: string;
  }[];
};
