import { createFileRoute } from "@tanstack/react-router";
import { CodeBlock } from "@/components/kof/CodeBlock";
import { Ascii, Card, Section } from "@/components/kof/primitives";

export const Route = createFileRoute("/web")({
  head: () => ({
    meta: [
      { title: "Web — Kof" },
      {
        name: "description",
        content:
          "kof serve já existe e é o começo da plataforma web da Kof: HTTP, JSON, banco, async e concorrência como capacidades da plataforma.",
      },
      { property: "og:title", content: "Web — Kof" },
      {
        property: "og:description",
        content: "Construir uma aplicação web sem construir antes um ecossistema de frameworks.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://koflang.github.io/web" },
    ],
    links: [{ rel: "canonical", href: "https://koflang.github.io/web" }],
  }),
  component: WebPage,
});

function WebPage() {
  return (
    <main>
      <Section
        index="01"
        eyebrow="Web"
        title="Construa uma aplicação web sem construir antes um ecossistema de frameworks."
        lead="A visão: HTTP, banco, mensageria, assincronismo e segurança como capacidades da plataforma, não como pilhas de dependências montadas manualmente em todo projeto."
      >
        <Ascii label="visão da plataforma">{`Kof Application
       │
       ├── HTTP
       ├── JSON
       ├── Database
       ├── Authentication
       ├── Messaging
       ├── Async
       └── Concurrency`}</Ascii>
        <p className="mt-6 max-w-2xl text-sm text-muted-foreground">
          Nada disso é apresentado aqui como API final. As assinaturas concretas serão definidas
          conforme a standard library e o runtime evoluírem.
        </p>
      </Section>

      <Section
        index="02"
        eyebrow="Web server"
        title="kof serve"
        lead="O servidor web faz parte da CLI oficial. É o começo real da plataforma web, não um framework de controllers."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <CodeBlock
            language="shell"
            filename="terminal"
            showLineNumbers={false}
            code={`$ kof serve app.kf
$ kof serve app.kf --port 8080`}
          />
          <div className="grid gap-4">
            <Card title="kof serve" status="available">
              Serve uma aplicação Kof diretamente a partir do arquivo fonte. Na JVM, cada conexão
              roda em virtual thread, sem servlet container e sem Spring.
            </Card>
            <Card title="HTTP e JSON na stdlib" status="available">
              <span className="font-mono">web.app()</span>, rotas com path params, query, headers,{" "}
              <span className="font-mono">app.security()</span> (rate-limit/CORS/CSRF/auth/RBAC) e
              OAuth2 resource server na JVM. No KofJS, o servidor é o{" "}
              <span className="font-mono">KofJsWebServer</span> raw-socket (HTTP, SSE, WebSocket e
              TLS numa porta), com <span className="font-mono">app.ws</span> fechado na RC-1 (#1158)
              e SNI, mTLS e reloadTls fechados na RC-3 (#1159). No Native x86-64, HTTP/1.1 asm com
              keep-alive, pipelining, <span className="font-mono">app.sse</span> (WEB003) e{" "}
              <span className="font-mono">app.ws</span> (WEB004) desde a RC-1 (#1159), rota por
              segmento com <span className="font-mono">:id</span>,{" "}
              <span className="font-mono">status()</span> e{" "}
              <span className="font-mono">headerSet</span>. Residuais: TLS/mTLS no Native (WEB002),
              servidor inteiro no cross riscv64/aarch64 (NAT007), ACME fora da JVM (WEB008) e{" "}
              <span className="font-mono">http.insecure()</span> que mantém HTTP002 por desenho.
              JSON tipado (<span className="font-mono">json.decode&lt;User&gt;</span>) nos três
              targets.
              <br />
              Desde a 0.7.3: <span className="font-mono">remoteAddr()</span>,{" "}
              <span className="font-mono">app.listen(host, port)</span>,{" "}
              <span className="font-mono">app.use</span> funcionando (PR #1092), hardening opt-in e
              middleware sentinela.
            </Card>
            <Card title="gRPC (kof.grpc)" status="available">
              Cliente gRPC unary em Kof puro sobre os sockets do{" "}
              <span className="font-mono">kof.net</span>: wire format protobuf verificado contra a
              stack real (grpcio), HPACK literal, HTTP/2 (preface/SETTINGS/HEADERS/DATA) e o ciclo
              unary completo provado por E2E; na RC-3 chegou a fatia 1 do servidor h2c em Kof puro
              (unary + server streaming). Codec, frame e HPACK rodam em todo alvo; só o dial precisa
              dos sockets da JVM. Pendentes: app.grpc, geração de código a partir de .proto e
              interop de referência no lado servidor. Gaps nomeados GRPC001–GRPC008 (compressão,
              Huffman, flow control, TLS), nunca fallback silencioso.
            </Card>
          </div>
        </div>
      </Section>

      <Section
        index="03"
        eyebrow="Objetivo"
        title="Frontend, backend, database, auth, messaging e async com pouquíssimos arquivos de código de negócio."
        lead="Esse é o objetivo de longo prazo da plataforma, e ele ainda não está entregue. O que existe hoje: backends JVM e Native estáveis, servidor web real na JVM (com OAuth2 + app.security), servidor no KofJS (TLS desde a 0.9.0, WebSocket desde a RC-1 e SNI/mTLS desde a RC-3) e HTTP/1.1 asm no Native (keep-alive, pipelining, SSE e WebSocket no x86-64), com gaps residuais nomeados (WEB002 no Native e NAT007 no cross)."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card title="HTTP deve ser simples" status="available" />
          <Card title="Banco deve ser simples" status="available" />
          <Card title="Mensageria deve ser simples" status="available" />
          <Card title="Assincronismo deve ser simples" status="in-development" />
          <Card title="Concorrência deve ser simples" status="available" />
          <Card title="Segurança deve ser simples" status="available" />
          <Card title="Supervisão deve ser simples" status="available" />
        </div>
      </Section>

      <Section
        index="04"
        eyebrow="Provocação"
        title="Não queremos substituir o Spring por outro Spring."
        lead="Kof não quer criar um “Kof Spring”. Nem um “Kof Hibernate”. Nem uma camada de abstração em cima de outra camada de abstração. A pergunta é: por que essa complexidade precisa existir em primeiro lugar?"
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <Ascii label="hoje">{`Spring
Hibernate
ORM
DI
AOP
Controllers
Repositories
DTOs
Configuration
...`}</Ascii>
          <Ascii label="kof">{`Kof
Compiler
Runtime
Standard Library`}</Ascii>
        </div>
        <p className="mt-6 max-w-2xl text-sm text-muted-foreground">
          O objetivo não é remover capacidade. É remover cerimônia.
        </p>
      </Section>
    </main>
  );
}
