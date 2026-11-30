"use client";

import { useState } from "react";

const pill = "inline-flex items-center gap-2 rounded-[80px] border border-mist px-4 py-2 text-[13px] transition-colors hover:border-smoke hover:text-ember";

/** Copia o link curto do artigo (o que cabe num story ou numa mensagem). */
export function CopyLink({ url, label = "Copiar link curto", className = pill }: { url: string; label?: string; className?: string }) {
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setState("ok");
    } catch {
      setState("fail");
    }
    window.setTimeout(() => setState("idle"), 4000);
  }

  return (
    <button type="button" onClick={copy} className={`cursor-pointer ${className}`} title={url}>
      <span aria-live="polite">{state === "ok" ? "Link copiado ✓" : state === "fail" ? url.replace(/^https:\/\//, "") : label}</span>
    </button>
  );
}

/** Compartilhar artigo: copiar o link curto, abrir o menu do celular ou mandar no WhatsApp. */
export function ShareLinks({ url, title, className = "" }: { url: string; title: string; className?: string }) {
  async function share() {
    if (navigator.share) {
      // o usuário pode fechar o menu sem escolher nada — não é erro
      await navigator.share({ title, url }).catch(() => {});
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`, "_blank", "noreferrer");
    }
  }

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <CopyLink url={url} />
      <button type="button" onClick={share} className={`cursor-pointer ${pill}`}>
        Compartilhar
      </button>
      <a href={`https://wa.me/?text=${encodeURIComponent(`${title} — ${url}`)}`} target="_blank" rel="noreferrer" className={pill}>
        WhatsApp
      </a>
    </div>
  );
}
