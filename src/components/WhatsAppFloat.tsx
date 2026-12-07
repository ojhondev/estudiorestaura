"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { WHATSAPP } from "@/lib/content";

const AUTO_KEY = "er:zap-auto";
const AUTO_DELAY = 10_000;

/** Ícone oficial do WhatsApp (Simple Icons, CC0). */
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
      <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
    </svg>
  );
}

/**
 * Botão flutuante de WhatsApp (canto inferior direito, desktop e celular).
 * Abre sozinho uma vez por visita, depois de 10s navegando; "Iniciar conversa" leva ao WhatsApp do estúdio.
 */
export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);

  // abre sozinho uma vez por visita (o layout persiste entre páginas, então o tempo soma a navegação)
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(AUTO_KEY)) return;
    } catch {
      /* sem sessionStorage: segue */
    }
    const t = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(AUTO_KEY, "1");
      } catch {
        /* ignore */
      }
      setOpen(true);
    }, AUTO_DELAY);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="zap fixed bottom-[calc(var(--cookie-h,0px)+clamp(1rem,4vw,1.75rem))] right-[clamp(1rem,4vw,2rem)] z-[60] flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="Conversar no WhatsApp"
          className="zap-card w-[min(300px,calc(100vw-2rem))] overflow-hidden rounded-[12px] bg-paper shadow-[0_18px_50px_-12px_rgba(0,0,0,0.35)]"
        >
          <div className="flex items-center gap-3 bg-[#075e54] px-4 py-3 text-white">
            <Image src="/whatsapp-avatar.png" alt="" width={36} height={36} className="size-9 shrink-0 rounded-full" />
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block text-[15px] font-semibold">Estúdio Restaura</span>
              <span className="block text-[12px] text-white/75">Responde em instantes</span>
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid size-8 cursor-pointer place-items-center rounded-full hover:bg-white/15"
              aria-label="Fechar"
            >
              <CloseIcon className="size-4" />
            </button>
          </div>
          <div className="bg-[#efeae2] px-4 py-5">
            <div className="max-w-[90%] rounded-[8px] rounded-tl-none bg-white px-3.5 py-2.5 text-[14px] leading-snug text-ink shadow-sm">
              <span className="mb-0.5 block text-[12px] font-semibold text-[#075e54]">Estúdio Restaura</span>
              Olá, seja bem-vindo ao Estúdio Restaura! Como podemos ajudar?
            </div>
          </div>
          <div className="p-3">
            <a
              href={WHATSAPP.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("WhatsApp", { origem: "botao-flutuante" })}
              className="flex h-11 items-center justify-center gap-2 rounded-full bg-[#25d366] text-[15px] font-semibold text-white transition-colors hover:bg-[#1ebe5b]"
            >
              <WhatsAppIcon className="size-5" /> Iniciar conversa
            </a>
          </div>
        </div>
      )}

      <div className="flex items-center gap-3">
        {!open && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="zap-label hidden cursor-pointer rounded-[8px] bg-paper px-3.5 py-2 text-[14px] text-ink shadow-[0_6px_20px_-6px_rgba(0,0,0,0.3)] sm:block"
          >
            Entre em Contato
          </button>
        )}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid size-14 cursor-pointer place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_28px_-6px_rgba(37,211,102,0.6)] transition-transform hover:scale-105"
          aria-label={open ? "Fechar conversa do WhatsApp" : "Falar no WhatsApp"}
          aria-expanded={open}
        >
          {open ? <CloseIcon className="size-6" /> : <WhatsAppIcon className="size-7" />}
        </button>
      </div>
    </div>
  );
}
