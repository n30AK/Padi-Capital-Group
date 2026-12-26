import { readFile } from "node:fs/promises";
import path from "node:path";
import { documentLibrary, getDocument } from "@/lib/documents";

export function generateStaticParams() {
  return documentLibrary.map((document) => ({ slug: document.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const document = getDocument(slug);
  if (!document) return new Response("Dokumen tidak ditemukan.", { status: 404 });
  const source = await readFile(path.join(process.cwd(), "docs", document.file), "utf8");
  return new Response(source, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": `attachment; filename="${document.slug}.md"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
