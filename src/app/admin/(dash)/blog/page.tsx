import Link from "next/link";
import { allPosts } from "../../data";
import { CopyLink } from "@/components/ShareLinks";

export default async function BlogAdmin() {
  const rows = await allPosts();

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-light tracking-tight">Blog</h1>
        <Link
          href="/admin/blog/novo"
          className="rounded-[80px] bg-char px-4 py-2 text-[13px] font-medium text-paper"
        >
          Novo artigo
        </Link>
      </div>

      <div className="mt-6 divide-y divide-mist rounded-[8px] border border-mist bg-paper">
        {rows.length === 0 && (
          <p className="px-4 py-6 text-[14px] text-pewter">
            Nenhum artigo cadastrado. O site está usando os textos padrão.
          </p>
        )}
        {rows.map((p) => (
          <div key={p.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 hover:bg-mist/50">
          <Link href={`/admin/blog/${p.id}`} className="flex min-w-0 flex-1 items-center gap-4">
            <span className="flex-1 text-[14px] font-medium">{p.title}</span>
            <span className="hidden text-[12px] text-smoke sm:block">{p.tag}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] ${
                p.published ? "bg-pine/15 text-pine" : "bg-smoke/15 text-smoke"
              }`}
            >
              {p.published ? "publicado" : "rascunho"}
            </span>
          </Link>
          {p.published && (
            <CopyLink
              url={`https://estudiorestaura.com.br/b/${p.id}`}
              label="Copiar link curto"
              className="rounded-[80px] border border-mist px-3 py-1 text-[12px] hover:border-smoke"
            />
          )}
          </div>
        ))}
      </div>
    </div>
  );
}
