import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "../../../components/shared/page-hero";
import { PageShell } from "../../../components/shared/page-shell";
import { RichText } from "../../../components/shared/rich-text";
import { formatBlogDate, getBlog, getBlogAlternates, getBlogLanguages, getPublishedArticles } from "@/lib/blog";
import { absoluteUrl, isSupportedLanguage, supportedLanguages } from "@/lib/site";
import type { BlogText } from "@/app/content/blog-types";
import { TrackedBlogBookLink } from "../../../components/analytics/tracked-blog-book-link";

type Props = { params: Promise<{ lang: string; slug: string }> };

function renderText(text: BlogText) {
  return typeof text === "string" ? text : text.map((part, index) =>
    typeof part === "string" ? part : <em key={index}>{part.emphasis}</em>,
  );
}

export function generateStaticParams() {
  return supportedLanguages.flatMap((lang) =>
    getPublishedArticles(lang).map(({ slug }) => ({ lang, slug })),
  );
}

async function getArticle(params: Props["params"]) {
  const { lang, slug } = await params;
  if (!isSupportedLanguage(lang)) notFound();
  const article = getPublishedArticles(lang).find((entry) => entry.slug === slug);
  if (!article) notFound();
  return { lang, article };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, article } = await getArticle(params);
  const seoTitle = article.seoTitle ?? article.title;
  return {
    title: article.seoTitle ? { absolute: seoTitle } : seoTitle,
    description: article.description,
    alternates: getBlogAlternates(lang, article.slug),
    openGraph: {
      type: "article",
      title: seoTitle,
      description: article.description,
      url: absoluteUrl(`/${lang}/blog/${article.slug}`),
      publishedTime: article.date,
      authors: [article.author],
      ...(article.image && { images: [{ url: article.image.src, alt: article.image.alt }] }),
    },
    twitter: {
      card: "summary",
      title: seoTitle,
      description: article.description,
      ...(article.image && { images: [{ url: article.image.src, alt: article.image.alt }] }),
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { lang, article } = await getArticle(params);
  const other = lang === "de" ? "es" : "de";
  const hasTranslation = getBlogLanguages(article.slug).includes(other);
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    inLanguage: lang,
    url: absoluteUrl(`/${lang}/blog/${article.slug}`),
    author: { "@type": "Person", name: article.author, jobTitle: article.authorRole },
    publisher: { "@type": "Organization", name: "Negative Dialektik" },
    mainEntityOfPage: absoluteUrl(`/${lang}/blog/${article.slug}`),
    ...(article.image && { image: absoluteUrl(article.image.src) }),
  };

  return (
    <PageShell>
      <article>
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify(data).replace(/</g, "\\u003c"),
        }} />
        <PageHero title={article.title} eyebrow={article.eyebrow} lead={article.lead ? undefined : article.description} />
        <p className="mb-8 text-sm text-[var(--color-text-secondary)]">
          {article.author}{article.authorRole && <> · {article.authorRole}</>} · <time dateTime={article.date}>{formatBlogDate(article.date, lang)}</time>
        </p>
        <RichText>
          {article.lead && <p>{renderText(article.lead)}</p>}
          {article.sections.map((section, index) => (
            <section key={index}>
              {section.heading && <h2>{section.heading}</h2>}
              {section.paragraphs.map((paragraph, item) => <p key={item}>{renderText(paragraph)}</p>)}
            </section>
          ))}
          {article.reference && (
            <section>
              <h2>{article.reference.heading}</h2>
              <p>{renderText(article.reference.text)}</p>
            </section>
          )}
        </RichText>
        {article.bookCta && (
          <div className="mt-8">
            <TrackedBlogBookLink
              href={`/${lang}/buecher/${article.bookCta.slug}`}
              articleSlug={article.slug}
              bookSlug={article.bookCta.slug}
            >
              {renderText(article.bookCta.label)}
            </TrackedBlogBookLink>
          </div>
        )}
        <div className="mt-10 flex flex-wrap gap-5">
          <Link className="underline" href={`/${lang}/blog`}>{getBlog(lang).back}</Link>
          {hasTranslation && (
            <Link className="underline" href={`/${other}/blog/${article.slug}`} hrefLang={other}>
              {other === "de" ? "Deutsch" : "Español"}
            </Link>
          )}
        </div>
      </article>
    </PageShell>
  );
}
