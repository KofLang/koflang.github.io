import { createFileRoute } from "@tanstack/react-router";
import { GITHUB, Section, StatusBadge } from "@/components/kof/primitives";
import { CollapseList, EraAccordion } from "@/components/kof/era-accordion";
import { concluidoEras, emDesenvolvimento, planejado } from "@/lib/kof-roadmap";

export const Route = createFileRoute("/roadmap")({
  head: () => ({
    meta: [
      { title: "Roadmap — Kof" },
      {
        name: "description",
        content:
          "O que já está pronto, o que está em desenvolvimento e o que está planejado na linguagem Kof. Sem datas falsas.",
      },
      { property: "og:title", content: "Roadmap — Kof" },
      {
        property: "og:description",
        content: "Estado real do compilador, backends, stdlib e tooling da Kof.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://koflang.github.io/roadmap" },
    ],
    links: [{ rel: "canonical", href: "https://koflang.github.io/roadmap" }],
  }),
  component: RoadmapPage,
});

function RoadmapPage() {
  return (
    <main>
      <Section
        index="01"
        eyebrow="Roadmap"
        title="Sem datas falsas. Apenas estado."
        lead="O que existe, o que está sendo construído e para onde o projeto vai, curado a partir do repositório da linguagem. Cada bloco colapsa; o detalhe item a item fica a um clique."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-md border border-border bg-surface p-3">
            <div className="flex items-center justify-between gap-3 px-1 py-2">
              <h3 className="font-mono text-sm uppercase tracking-widest">Concluído</h3>
              <StatusBadge status="available" />
            </div>
            <EraAccordion eras={concluidoEras} />
          </div>

          <div className="rounded-md border border-border bg-surface p-3">
            <div className="flex items-center justify-between gap-3 px-1 py-2">
              <h3 className="font-mono text-sm uppercase tracking-widest">Em desenvolvimento</h3>
              <StatusBadge status="in-development" />
            </div>
            <CollapseList
              label="Frente ativa"
              hint="o que está sendo construído"
              items={emDesenvolvimento}
            />
          </div>

          <div className="rounded-md border border-border bg-surface p-3">
            <div className="flex items-center justify-between gap-3 px-1 py-2">
              <h3 className="font-mono text-sm uppercase tracking-widest">Planejado</h3>
              <StatusBadge status="planned" />
            </div>
            <CollapseList
              label="Próximos passos"
              hint="para onde o projeto vai"
              items={planejado}
            />
          </div>
        </div>
      </Section>

      <Section
        index="02"
        eyebrow="Versionamento"
        title="MAJOR.MINOR.PATCH, e o pontinho da vergonha."
        lead="A regra é simples: major releases > major fixes > bugfixes. Da 0.1.0 (25/08) à linha atual, cada MINOR abriu superfície nova e cada PATCH estabilizou. A 0.9.0 (25/12) zerou os 1.0-blocks e a linha 1.0 abriu em 31/12 com a 1.0.0-RC-1 nas quatro plataformas; em 01/01, a 1.0.0-RC-3 saiu como pré-release datada nas quatro plataformas."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-md border border-border bg-surface p-5">
            <p className="font-mono text-sm text-muted-foreground">MAJOR.MINOR.PATCH</p>
            <p className="mt-4 text-sm text-muted-foreground">
              O PATCH é, por enquanto, o pontinho da vergonha: pequenas correções, ajustes e
              estabilização enquanto a linguagem ainda está na fase inicial. Ele sobe bastante. Faz
              parte.
            </p>
          </div>
          <div className="rounded-md border border-border bg-surface p-5">
            <p className="mono-label">Automação de release</p>
            <p className="mt-4 text-sm text-muted-foreground">
              Desde 11/10 cada push na <span className="font-mono">lab</span> dispara o{" "}
              <span className="font-mono">auto-cascade</span>: avaliação automática
              lab→testing→stable→prerelease com guarda fail-closed (só promove o que foi medido).
              Cada recusa do gate virou um fix real: 0.6.3 (export duplicado no ES module), 0.6.5
              (3ª tentativa de CI), 0.6.10 (flake do harness, root-caused) e 0.7.1 (bug de
              sequenciamento da chain). A 0.9.0 saiu como pré-release em 25/12 e o corte final não
              pré-release em 31/12 nas 4 plataformas. A 1.0.0-RC-1 fechou em 31/12 no run{" "}
              <span className="font-mono">52900021692</span>, direto da main; a 1.0.0-RC-3 saiu em
              01/01 como pré-release datada no run <span className="font-mono">53183289352</span>,
              com o lab em <span className="font-mono">VERSION 1.0.0-RC-3</span>.
            </p>
            <a
              className="mt-4 inline-block font-mono text-xs uppercase tracking-widest text-signal hover:underline"
              href={`${GITHUB}/releases`}
              target="_blank"
              rel="noreferrer noopener"
            >
              Ver releases →
            </a>
          </div>
        </div>
      </Section>
    </main>
  );
}
