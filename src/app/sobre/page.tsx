import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ImageBox } from "@/components/ImageBox";
import { getSectionImages } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Sobre o Estúdio",
  description:
    "O Estúdio Restaura reúne arquitetos, conservadores e restauradores dedicados ao patrimônio histórico e cultural.",
};

export const dynamic = "force-dynamic";

const NUMBERS = [
  ["15", "anos de atuação"],
  ["16", "projetos"],
  ["3", "estados de atuação"],
  ["4", "áreas integradas"],
];

const VALUES = [
  {
    title: "Intervenção mínima",
    body: "Conservar mais do que substituir. Cada camada removida é uma decisão irreversível — e por isso é sempre a última opção.",
  },
  {
    title: "Reversibilidade",
    body: "As adições contemporâneas se apoiam em estruturas autônomas, que podem ser retiradas sem deixar marca no bem histórico.",
  },
  {
    title: "Documentação",
    body: "Tudo é registrado: mapas de danos, ensaios, fichas por elemento. O projeto entrega também um arquivo para a manutenção futura.",
  },
  {
    title: "Distinguibilidade",
    body: "O novo não imita o antigo. A leitura das épocas permanece clara para quem visita o edifício.",
  },
];

const TEAM = [
  ["Paula Albuquerque", "Sócia e arquiteta restauradora", "paula"],
  ["Diego Gonçalves", "Sócio e mestre de ofício restaurador conservador", "diego"],
  ["Silvana Borges", "Arquiteta restauradora", "silvana"],
  ["Eduardo Santos", "Mestre de ofício", "eduardo"],
  ["Cláudia Rangel", "Conservadora restauradora", "claudia"],
  ["Letícia Carvalho", "Arquiteta", "leticia"],
  ["Jhonatan Ribeiro", "Tecnologia e assessoria de mídia", "jhonatan"],
];

export default async function SobrePage() {
  const sections = await getSectionImages();
  return (
    <>
      <PageHero
        slot="sobre"
        label="Quem somos"
        title="Sobre o Estúdio"
        imageLabel="Espaço para imagem — equipe / atelier"
        imageUrl={sections["pagehero.sobre"] || undefined}
        position="50% 12%"
      />

      <section className="shell grid gap-10 py-[clamp(4rem,9vw,6rem)] md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <p data-reveal="fade" className="label">
          Manifesto
        </p>
        <p data-reveal className="lora text-[clamp(1.1rem,1.8vw,1.4rem)] leading-[1.55] text-pewter">
          O Estúdio Restaura é um escritório especializado em arquitetura,
          conservação e restauro de patrimônio histórico e cultural. Fundado por
          profissionais experientes da área, preserva a memória e a autenticidade
          de edificações antigas e obras de arte — devolvendo legibilidade às
          camadas do tempo sem apagá-las.
        </p>
      </section>

      {/* mesmo modelo dos "Indicadores" da home: números enormes, alternando esquerda/centro/direita */}
      <section className="bleed border-y border-mist">
        <div className="shell flex flex-col gap-12 py-[clamp(3.5rem,8vw,6rem)] md:gap-6">
          {NUMBERS.map(([n, label], i) => (
            <div key={label} data-reveal className={`flex flex-col ${["items-start", "items-center", "items-end", "items-center"][i % 4]}`}>
              <span className="display block text-[clamp(4.5rem,18vw,12rem)] leading-[0.85] tabular-nums">{n}</span>
              <span className="mt-3 block text-[15px] text-smoke">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="shell grid gap-10 py-[clamp(4rem,9vw,6rem)] md:grid-cols-[0.8fr_1.2fr]">
        <h2 data-reveal className="h text-[clamp(1.75rem,3.5vw,2.5rem)]">
          Como trabalhamos
        </h2>
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {VALUES.map((v) => (
            <div key={v.title} data-reveal>
              <h3 className="text-[16px]">{v.title}</h3>
              <p className="mt-2 text-[15px] text-pewter">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell py-[clamp(3rem,7vw,5rem)]">
        <h2 data-reveal className="h text-[clamp(1.75rem,3.5vw,2.5rem)]">
          Equipe
        </h2>
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map(([name, role, foto]) => (
            <div key={name} data-reveal>
              <ImageBox
                src={`/fotos/equipe/${foto}.jpg`}
                alt={name}
                ratio="3 / 4"
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                position="50% 20%"
              />
              <p className="mt-4 text-[15px]">{name}</p>
              <p className="text-[13px] text-smoke">{role}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
