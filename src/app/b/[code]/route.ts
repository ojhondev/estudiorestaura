import { eq } from "drizzle-orm";
import { NextResponse, type NextRequest } from "next/server";
import { db, schema } from "@/lib/db";

/**
 * Link curto de artigo: /b/<id> → /blog/<slug>. Serve para stories, bio e mensagens.
 * Redirecionamento temporário (307): se o endereço do artigo mudar no admin, o link curto continua certo.
 * Parâmetros como ?utm_source=instagram são mantidos.
 */
export async function GET(request: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const target = new URL("/blog", request.url);
  const id = /^\d{1,9}$/.test(code) ? Number(code) : 0;

  if (id && db) {
    try {
      const [post] = await db
        .select({ slug: schema.posts.slug, published: schema.posts.published })
        .from(schema.posts)
        .where(eq(schema.posts.id, id))
        .limit(1);
      if (post?.published) target.pathname = `/blog/${post.slug}`;
    } catch (err) {
      console.error("[link curto] falha ao buscar o artigo", id, err);
    }
  }

  target.search = request.nextUrl.search;
  return NextResponse.redirect(target, 307);
}
