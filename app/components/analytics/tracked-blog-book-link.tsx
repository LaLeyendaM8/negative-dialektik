"use client";

import Link from "next/link";
import type { ReactNode } from "react";

export function TrackedBlogBookLink({ href, articleSlug, bookSlug, children }: {
  href: string;
  articleSlug: string;
  bookSlug: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-block border border-[var(--color-text)] px-5 py-3 transition-colors hover:bg-[var(--color-text)] hover:text-[var(--color-background)]"
      onClick={() => window.gtag?.("event", "blog_book_click", {
        article_slug: articleSlug,
        book_slug: bookSlug,
      })}
    >
      {children}
    </Link>
  );
}
