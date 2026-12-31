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
      { property: "og:image", content: "https://koflang.github.io/kof.png" },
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
        lead="O roadmap descreve o que existe, o que está sendo construído e para onde o projeto vai. O que está pronto é agrupado por era da linguagem — cada bloco colapsa; o detalhe item a item fica a um clique."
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
        title="MAJOR.MINOR.PATCH — e o pontinho da vergonha."
        lead="A regra de evolução é simples: major releases > major fixes > bugfixes. A primeira release estável, a 0.1.0, já foi lançada — a 0.5.0-beta foi mergeada em main (27/09), a 0.6.0 é release oficial (11/10) e a linha de patch 0.6.1→0.6.2→0.6.3→0.6.4→0.6.5→0.6.6→0.6.7→0.6.8→0.6.9→0.6.10 foi publicada pela auto-cascade em ~21 dias (a 0.6.5 precisou de 3 tentativas de CI, a 0.6.10 de 2 — cada recusa virou um fix root-caused; as demais passaram de primeira); e a menor 0.7.0 saiu na sequência (02/11) por ordem da mantenedora — a linha 0.6.x encerra na 0.6.10; a patch 0.7.1 chegou em 04/11 com TLS de produção na JVM, a 0.7.2 em 05/11 restaurou o corte de primeira (o fix de sequenciamento segurou) e a 0.7.3 em 15/11 saiu com zero open 1.0-blocks — o #1134 reclassificado com a limitação declarada loud, não waiveada; a 0.8.0 saiu em 19/11 (no 3º dispatch, cada recusa um fix real do gate) e traz o SIGBUS do #1134 IMPLEMENTADO, não documentado; a 0.8.1 em 23/11 levou o Native do macOS do M-2 ao M-6, e a 0.9.0 em 25/12 zerou os 1.0-blocks na véspera do corte — 23 issues fechadas com prova executada numa noite — levando kof.quantum, kof.term e o servidor local seguro de lab para release — publicada em 25/12 nas quatro plataformas como pré-release, com o corte final não-pré-release publicado em 31/12 para linux-x86_64, macOS x86_64 e Windows x86_64 (o selo Latest já é a 0.9.0; o pacote macos-arm64 segue na fila do runner)."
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
            <p className="mono-label">Automação de release — landed</p>
            <p className="mt-4 text-sm text-muted-foreground">
              Desde 11/10 cada push na <span className="font-mono">lab</span> dispara o{" "}
              <span className="font-mono">auto-cascade</span>: avaliação automática
              lab→testing→stable→prerelease com guarda fail-closed (só promove o que foi medido). Os
              cortes 0.6.0, 0.6.1, 0.6.2, 0.6.3, 0.6.4, 0.6.5, 0.6.6, 0.6.7, 0.6.8, 0.6.9, 0.6.10,
              0.7.0, 0.7.1, 0.7.2, 0.7.3, 0.8.0, 0.8.1 e 0.9.0 já rodaram nesse pipeline — incluindo
              recusas honestas do gate: a 0.6.3 quando o ES module do runtime saiu com export
              duplicado (re-cortada no dia seguinte); a 0.6.5, cujas tags só saíram na 3ª tentativa
              de CI em 16/10; a 0.6.10, cujo 1º CI recusou por um teste FLAKE do harness
              (borrow-race) — root-caused e corrigido no lab com a asserção intacta, nunca waiveada,
              e verde na 2ª tentativa; e a 0.7.1, que também precisou da 2ª tentativa porque a 1ª
              recusa foi um bug REAL de sequenciamento (a chain promoveu um commit com VERSION ainda
              0.7.0 e o candidato esbarrou nas tags 0.7.0 já existentes) — corrigido propagando o
              bump às 4 branches antes do dispatch. A 0.8.0, no 3º dispatch, recusou duas vezes por
              motivos também reais: o gate precisava provisionar o cross-toolchain, libpcap e
              OpenBLAS que as faces novas (Linalg, Pcap, FFI cross, MATH-D) rodam de verdade, e
              depois a exclusão da família do #1172 passou a carregar a âncora nomeada do issue.
              Cada recusa virou um fix real, não um retry cego; 0.6.6, 0.6.7, 0.6.8, 0.6.9, a menor
              0.7.0, a 0.7.2 e a 0.7.3 passaram de primeira, a 0.8.0 fechou no 3º dispatch com o
              runner provisionado e a 0.8.1 também fechou no 3º dispatch, com as duas recusas
              anteriores sendo bugs do próprio CI da release (#1193, #1194), não flake. A 0.9.0 saiu
              como pré-release em 25/12 (duas plataformas de manhã, duas no re-dispatch após os
              consertos 13cb3bb3f/5dfed77da) e o corte final sem data saiu em 31/12 da main (run
              52857073053, após o fix do DBG1276 no PR #1271): linux-x86_64, macos-x86_64 e
              windows-x86_64 publicados como estáveis, com o selo Latest passando à 0.9.0; o pacote
              macos-arm64 segue na fila do runner.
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
