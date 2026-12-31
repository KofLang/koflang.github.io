import { createFileRoute } from "@tanstack/react-router";
import {
  Ascii,
  Card,
  CURSO,
  EDITOR_GITHUB,
  GITHUB,
  RELEASES,
  Section,
  THEME_MAKER,
} from "@/components/kof/primitives";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Kof" },
      {
        name: "description",
        content:
          "O que é Kof, o que Kof não é, e o que a licença GPLv3 significa para quem escreve software com a linguagem.",
      },
      { property: "og:title", content: "About — Kof" },
      {
        property: "og:description",
        content: "Uma linguagem de verdade, em desenvolvimento ativo. GPLv3.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://koflang.github.io/about" },
      { property: "og:image", content: "https://koflang.github.io/kof.png" },
    ],
    links: [{ rel: "canonical", href: "https://koflang.github.io/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main>
      <Section
        index="01"
        eyebrow="About"
        title="Estamos construindo uma linguagem de verdade."
        lead="Kof é uma linguagem de programação geral, fortemente tipada e estaticamente tipada, com compilador próprio, Kof IR e múltiplos backends. Está em desenvolvimento ativo — a primeira estável (0.1.0) já saiu e o dia a dia chegou na 0.9.0, publicada em 25/12 — a linha de patch 0.6.1→0.6.2→0.6.3→0.6.4→0.6.5→0.6.6→0.6.7→0.6.8→0.6.9→0.6.10 foi publicada em ~21 dias pela auto-cascade por commit, a menor 0.7.0 saiu na sequência (02/11) por ordem da mantenedora, a 0.7.1 pousou em 04/11 com TLS de produção, a 0.7.2 em 05/11 fechou o `await`/`spawn` nu, a 0.7.3 em 15/11 entregou o Kof.expr completo, gRPC em Kof puro e o contrato de embedding do KofScript, e a 0.8.0 em 19/11 fechou o SIGBUS do aarch64 por implementação, completou a face FFI pointer-heavy (Handle opaco, copy-out de arrays, BLAS até `gemm`) e ligou por default a mitigação do CVE-2026-114938, e a 0.8.1 em 23/11 levou o Native do macOS do M-2 ao M-6 (allocator sobre a libSystem, TLS por pthread key com a recusa NATIVE005 sumindo, sincronia no ulock do Darwin, stat/net/io/relógio pela costura), o `kof run --target wasi` passando a EXECUTAR o módulo, o `math.cos` no WASI, o `Buffer` como tipo nominal e uma leva de bugs de sonda que deixaram de emitir bytecode inválido (SEM025/SEM014 no lugar de VerifyError), e a 0.9.0 em 25/12 zerou os 1.0-blocks na véspera do corte — 23 issues fechadas com prova executada numa noite (inclusive o #1135 do macOS, como emissor pousado, e o #1208 das importações transitivas, pinado na árvore), com o `kof.quantum` 1.0+2.0 e o `kof.term` saindo de lab para release, o servidor local seguro com mTLS, limite de corpo, prazos cooperativos e escrita durável na JVM, o instante ISO byte-idêntico no Native x86-64, o `main(args)` recebendo argv no nativo e a gramática do editor sincronizada com o lexer — e, com honestidade de plataforma: a 0.9.0 saiu em 25/12 nas quatro plataformas (linux-x86_64 e macos-x86_64 de manhã; macos-arm64 e windows-x86_64 à tarde, após consertos do CI) como pré-release no GitHub; em 31/12 saiu o corte final não-pré-release (kof-0.9.0-linux-x86_64, kof-0.9.0-macos-x86_64 e kof-0.9.0-windows-x86_64 como estáveis, com o selo Latest passando à 0.9.0; macos-arm64 segue na fila do runner) — e este site se compromete a não transformar isso em promessa vazia."
      >
        <blockquote className="rounded-md border-l-2 border-signal bg-surface p-5 text-base leading-relaxed">
          Algumas pessoas olham para um problema e escrevem uma biblioteca. Outras escrevem um
          framework. Algumas criam uma ferramenta. Eu aparentemente olhei para o ecossistema inteiro
          e pensei:
          <span className="mt-2 block text-signal">
            “Tá tudo complicado demais. Vou criar uma linguagem.”
          </span>
          <footer className="mt-3 text-sm text-muted-foreground">
            E, aparentemente, uma linguagem só também não era suficiente.
          </footer>
        </blockquote>
      </Section>

      <Section
        index="02"
        eyebrow="Identidade"
        title="O que Kof NÃO é."
        lead="Tão importante quanto o que é:"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Java com outra sintaxe",
            "Kotlin 2",
            "Julia para JVM",
            "Um transpiler",
            "Um gerador de Java",
            "Um interpretador fantasiado de compilador",
          ].map((item) => (
            <div
              key={item}
              className="rounded-md border border-border bg-surface px-4 py-3 font-mono text-sm"
            >
              ✗ {item}
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-2xl text-sm text-muted-foreground">
          Kof é uma linguagem. Um compilador. Uma IR. Vários backends.
        </p>
      </Section>

      <Section
        index="03"
        eyebrow="Documentação do projeto"
        title="Três pastas, três públicos."
        lead="docs/ diz como Kof é (estado e arquitetura). learn/ ensina como usar. training/ alimenta quem gera código Kof."
      >
        <Ascii label="repositório">{`Kof4j/
├── docs/       → arquitetos, mantenedores, decisões
├── learn/      → humanos aprendendo Kof
└── training/   → LLMs e ferramentas aprendendo Kof`}</Ascii>
      </Section>

      <Section
        index="04"
        eyebrow="Licença"
        title="Compilador open source. Seu software é seu."
        lead="Kof é software livre distribuído sob a GNU General Public License v3.0. Isso se aplica ao código-fonte do compilador, ferramentas e demais componentes do projeto."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <Card title="GPLv3 no compilador">
            O código-fonte da plataforma é livre e permanece aberto.
          </Card>
          <Card title="Seu código é seu">
            Programas escritos em Kof NÃO são automaticamente GPLv3. Software proprietário escrito
            em Kof é permitido, desde que respeite as licenças das dependências que efetivamente
            incorporar.
          </Card>
        </div>
      </Section>

      <Section index="05" eyebrow="Projeto" title="Links oficiais">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer noopener"
            className="group rounded-md border border-border bg-surface p-5 transition-colors hover:border-signal"
          >
            <h3 className="font-mono text-sm font-semibold group-hover:text-signal">A linguagem</h3>
            <p className="mt-2 text-sm text-muted-foreground">github.com/KofLang/Kof4j</p>
          </a>
          <a
            href={EDITOR_GITHUB}
            target="_blank"
            rel="noreferrer noopener"
            className="group rounded-md border border-border bg-surface p-5 transition-colors hover:border-signal"
          >
            <h3 className="font-mono text-sm font-semibold group-hover:text-signal">
              Editor de texto
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">koflang.github.io/Kof-Editor</p>
          </a>
          <a
            href={THEME_MAKER}
            target="_blank"
            rel="noreferrer noopener"
            className="group rounded-md border border-border bg-surface p-5 transition-colors hover:border-signal"
          >
            <h3 className="font-mono text-sm font-semibold group-hover:text-signal">Theme Maker</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              koflang.github.io/Kof-editor-theme-maker
            </p>
          </a>
          <a
            href={CURSO}
            target="_blank"
            rel="noreferrer noopener"
            className="group rounded-md border border-border bg-surface p-5 transition-colors hover:border-signal"
          >
            <h3 className="font-mono text-sm font-semibold group-hover:text-signal">
              Curso gratuito
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              github.com/lunalully/curso-completo-de-kof
            </p>
          </a>
          <a
            href={RELEASES}
            target="_blank"
            rel="noreferrer noopener"
            className="group rounded-md border border-border bg-surface p-5 transition-colors hover:border-signal"
          >
            <h3 className="font-mono text-sm font-semibold group-hover:text-signal">Releases</h3>
            <p className="mt-2 text-sm text-muted-foreground">Downloads oficiais</p>
          </a>
          <a
            href={`${GITHUB}/blob/main/docs/LICENSING.md`}
            target="_blank"
            rel="noreferrer noopener"
            className="group rounded-md border border-border bg-surface p-5 transition-colors hover:border-signal"
          >
            <h3 className="font-mono text-sm font-semibold group-hover:text-signal">Licença</h3>
            <p className="mt-2 text-sm text-muted-foreground">Detalhes completos da GPLv3</p>
          </a>
        </div>
      </Section>
    </main>
  );
}
