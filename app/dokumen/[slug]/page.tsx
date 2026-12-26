import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { readFile } from "node:fs/promises";
import path from "node:path";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowDownToLine, FileText } from "lucide-react";
import { documentDownloadHref, documentLibrary, getDocument } from "@/lib/documents";
import { withBasePath } from "@/lib/paths";
import { PageHero } from "@/components/page-hero";

export function generateStaticParams() {
  return documentLibrary.map((document) => ({ slug: document.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const document = getDocument(slug);
  return { title: document?.title ?? "Dokumen", description: document?.description };
}

function resolveHref(href: string | undefined) {
  if (!href) return "#";
  if (href.startsWith("../public/")) return withBasePath(href.replace("../public/", "/"));
  if (href.startsWith("public/")) return withBasePath(`/${href}`);
  if (!/^(https?:|mailto:|tel:|#)/.test(href) && href.endsWith(".md")) {
    return withBasePath(`/dokumen/${href.replace(/^\.\//, "").replace(/\.md$/, "")}`);
  }
  return href;
}

const markdownComponents: Components = {
  a: ({ href, children }) => {
    const resolved = resolveHref(href);
    const external = /^https?:\/\//.test(resolved);
    return <a href={resolved} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>;
  },
};

export default async function DocumentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const document = getDocument(slug);
  if (!document) notFound();
  const source = await readFile(path.join(process.cwd(), "docs", document.file), "utf8");
  const markdown = source.replace(/^# [^\n]+\n+/, "");

  return (
    <>
      <PageHero eyebrow={`Dokumen ${document.category}`} title={document.title} description={document.description} breadcrumb="Dokumen">
        <div className="flex flex-wrap gap-3">
          <a href={documentDownloadHref(document.slug)} download className="btn btn-primary"><ArrowDownToLine className="h-4 w-4" /> Unduh Markdown</a>
          <Link href="/dokumen" className="btn border border-forest/20 text-forest">Semua Dokumen</Link>
        </div>
      </PageHero>
      <section className="bg-cream py-16 md:py-24">
        <div className="container-wide">
          <div className="mb-10 flex flex-col gap-4 border-b border-ink/10 pb-7 text-xs text-ink/65 md:flex-row md:items-center md:justify-between">
            <span className="inline-flex items-center gap-2"><FileText className="h-4 w-4 text-moss" /> {document.file} · Versi 1.0 · 26 Desember 2026</span>
            <Link href="/dokumen" className="link-arrow text-forest"><ArrowLeft className="h-4 w-4" /> Kembali ke pustaka</Link>
          </div>
          <article className="document-content mx-auto max-w-4xl">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>{markdown}</ReactMarkdown>
          </article>
        </div>
      </section>
    </>
  );
}
