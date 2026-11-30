export type BlogText = string | (string | { emphasis: string })[];

export type BlogArticle = {
  slug: string;
  status: "draft" | "published";
  title: string;
  seoTitle?: string;
  description: string;
  eyebrow?: string;
  lead?: BlogText;
  date: string;
  author: string;
  authorRole?: string;
  image?: { src: string; alt: string };
  sections: { heading?: string; paragraphs: BlogText[] }[];
  reference?: { heading: string; text: BlogText };
  bookCta?: { slug: string; label: BlogText };
};
