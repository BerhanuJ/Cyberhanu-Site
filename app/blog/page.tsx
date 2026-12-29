import type { Metadata } from "next";
import { Suspense } from "react";
import { BlogBrowser, BlogView } from "@/components/BlogBrowser";
import { BlogClosing } from "@/components/BlogClosing";
import { PageFrame } from "@/components/PageFrame";
import { getPostSummaries } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog | Cyberhanu",
  description: "Written stories about cybersecurity and AI.",
};

export default function Blog() {
  const posts = getPostSummaries();
  return (
    <PageFrame>
      <main id="main" className="blog">
        {/* The topic, search and page number are in the address, which only the browser knows. */}
        <Suspense fallback={<BlogView posts={posts} />}>
          <BlogBrowser posts={posts} />
        </Suspense>
        <BlogClosing />
      </main>
    </PageFrame>
  );
}
