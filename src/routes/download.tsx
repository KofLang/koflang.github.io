import { createFileRoute } from "@tanstack/react-router";
import { CodeBlock } from "@/components/kof/CodeBlock";
import { Card, RELEASES, Section, StatusBadge } from "@/components/kof/primitives";

export const Route = createFileRoute("/download")({
  head: () => ({
    meta: [
      { title: "Download — Kof" },
      {
        name: "description",
        content:
          "Instale Kof como plataforma autocontida: compiler, CLI, runtime, stdlib, tooling e OpenJDK embutido. Sem instalar Java separadamente.",
      },
      { property: "og:title", content: "Download — Kof" },
      {
        property: "og:description",
        content:
          "Instale o Kof. Só isso. Distribuição oficial em github.com/KofLang/Kof4j/releases.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://koflang.github.io/download" },
      { property: "og:image", content: "https://koflang.github.io/kof.png" },
    ],
    links: [{ rel: "canonical", href: "https://koflang.github.io/download" }],
  }),
  component: DownloadPage,
});

const platforms = [
  { name: "Linux", arch: "x86_64" },
  { name: "macOS", arch: "arm64 (Apple Silicon)" },
  { name: "macOS", arch: "x86_64 (Intel)" },
  { name: "Windows", arch: "x86_64" },
];

function DownloadPage() {
  return (
    <main>
      <Section
        index="01"
        eyebrow="Download"
        title="Instale o Kof. Só isso."
        lead="Kof é distribuída como uma plataforma autocontida. O usuário não precisa instalar Java separadamente para utilizar a distribuição oficial."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {platforms.map((p) => (
            <a
              key={`${p.name}-${p.arch}`}
              href={RELEASES}
              target="_blank"
              rel="noreferrer noopener"
              className="group rounded-md border border-border bg-surface p-5 transition-colors hover:border-signal"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold tracking-tight">{p.name}</h3>
                <span className="font-mono text-xs text-muted-foreground">{p.arch}</span>
              </div>
              <p className="mt-6 font-mono text-xs uppercase tracking-widest text-signal">
                Ver releases →
              </p>
            </a>
          ))}
        </div>
        <p className="mt-4 font-mono text-[11px] text-muted-foreground">
          Os downloads apontam para as releases oficiais no GitHub. A 0.9.0 saiu em 25/12 nas quatro
          plataformas — linux-x86_64 e macOS x86_64 de manhã (09:15–09:16Z) e macOS arm64 e Windows
          x86_64 à tarde (14:54–14:57Z), após os consertos de CI —, publicada como pré-release: o
          release.yml marca prerelease para refs fora da main, então o selo Latest do GitHub ficou
          na 0.8.1 até o corte final. Esse corte veio da main depois do PR #1271 (30/12), que
          removeu o print DBG1276 que barrou o golden gate: o re-dispatch de 30/12 (run 52857073053)
          publicou em 31/12 às 00:32–00:33Z kof-0.9.0-linux-x86_64, kof-0.9.0-macos-x86_64 e
          kof-0.9.0-windows-x86_64 como releases estáveis, e o selo Latest passou à 0.9.0; o pacote
          macos-arm64 segue na fila do runner (o artefato datado de 25/12 segue disponível para
          ela). Nenhum link de build inexistente é publicado aqui.
        </p>
        <CodeBlock
          className="mt-6"
          language="shell"
          filename="instalação"
          showLineNumbers={false}
          code={`$ curl -fsSL https://raw.githubusercontent.com/KofLang/Kof4j/main/scripts/install.sh | bash
# detecta a plataforma, resolve a release mais recente,
# verifica SHA-256 e instala em ~/.local/share/kof`}
        />
      </Section>

      <Section
        index="02"
        eyebrow="Pacote oficial"
        title="O que vem dentro"
        lead="Uma instalação, uma plataforma."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "compiler",
            "CLI",
            "runtime",
            "stdlib",
            "tooling",
            "editor support",
            "OpenJDK embutido",
          ].map((item) => (
            <div
              key={item}
              className="rounded-md border border-border bg-surface px-4 py-3 font-mono text-sm"
            >
              {item}
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <Card title="Tooling API mínima">
            <span className="font-mono text-2xl text-foreground">21</span>
            <p className="mt-2">
              A JVM utilizada pelo tooling vem embutida na distribuição oficial.
            </p>
          </Card>
          <Card title="Targets da distribuição">
            <ul className="mt-1 space-y-2">
              <li className="flex items-center justify-between gap-3">
                <span className="font-mono">JVM</span>
                <StatusBadge status="available" />
              </li>
              <li className="flex items-center justify-between gap-3">
                <span className="font-mono">Native (x86_64)</span>
                <StatusBadge status="available" />
              </li>
              <li className="flex items-center justify-between gap-3">
                <span className="font-mono">Native (riscv64/aarch64)</span>
                <StatusBadge status="available" />
              </li>
              <li className="flex items-center justify-between gap-3">
                <span className="font-mono">KofScript</span>
                <StatusBadge status="available" />
              </li>
              <li className="flex items-center justify-between gap-3">
                <span className="font-mono">KofJS</span>
                <StatusBadge status="available" />
              </li>
              <li className="flex items-center justify-between gap-3">
                <span className="font-mono">Android (--target android + --apk)</span>
                <StatusBadge status="available" />
              </li>
              <li className="flex items-center justify-between gap-3">
                <span className="font-mono">KofC</span>
                <StatusBadge status="available" />
              </li>
            </ul>
          </Card>
        </div>
      </Section>

      <Section
        index="03"
        eyebrow="kof info"
        title="Diagnostique a instalação"
        lead="kof info existe para responder rapidamente qual versão, qual target e qual JVM estão em uso. O output abaixo é conceitual — o formato real é definido pela CLI instalada."
      >
        <CodeBlock
          language="shell"
          filename="terminal"
          showLineNumbers={false}
          code={`$ kof info

Kof 0.9.0
Release channel: beta
Tooling API: 21
OS: linux
Arch: x86_64
Target: linux-x86_64
JVM: Eclipse Adoptium 25.x (embedded)
Compiler: 0.9.0
Runtime: 0.9.0
Stdlib: 0.9.0
Targets: jvm, native, native.risc, native.arm, js, android (+ script, kof c)
LSP: available
Editor support: available
Install: ...`}
        />
      </Section>
    </main>
  );
}
