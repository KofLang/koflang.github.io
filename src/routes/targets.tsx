import { createFileRoute } from "@tanstack/react-router";
import { CodeBlock } from "@/components/kof/CodeBlock";
import { Ascii, Card, Section } from "@/components/kof/primitives";

export const Route = createFileRoute("/targets")({
  head: () => ({
    meta: [
      { title: "Targets — Kof" },
      {
        name: "description",
        content:
          "JVM, Native (x86_64, riscv64, aarch64; macos em desenvolvimento), KofJS, Android e KofScript: um único frontend de linguagem, Kof IR e backends dedicados. Kof não é um transpiler. KofScript é execução direta.",
      },
      { property: "og:title", content: "Targets — Kof" },
      {
        property: "og:description",
        content: "Kof IR para JVM bytecode, binário nativo e ES Modules.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://koflang.github.io/targets" },
      { property: "og:image", content: "https://koflang.github.io/kof.png" },
    ],
    links: [{ rel: "canonical", href: "https://koflang.github.io/targets" }],
  }),
  component: TargetsPage,
});

function TargetsPage() {
  return (
    <main>
      <Section
        index="01"
        eyebrow="Targets"
        title="Uma linguagem. Vários mundos."
        lead="O mesmo frontend de linguagem alimenta todos os backends. O código não muda porque o target mudou."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <Card title="JVM" status="available">
            <p>Integração com o ecossistema Java e execução na JVM.</p>
            <Ascii className="mt-4">{`Kof
 ↓
Kof Compiler
 ↓
Kof IR
 ↓
JVM Backend
 ↓
.class
 ↓
JVM`}</Ascii>
            <p className="mt-4">
              O backend JVM gera bytecode diretamente. Java é uma plataforma de interoperabilidade,
              não uma linguagem intermediária.
            </p>
          </Card>

          <Card title="Native" status="available">
            <p>Binários nativos sem exigir que o programador gerencie memória manualmente.</p>
            <Ascii className="mt-4">{`Kof
  ↓
Kof IR
  ↓
Native Backend
  ↓
Executable`}</Ascii>
            <p className="mt-4">
              ELF x86-64 — runtime asm próprio, sem libc no caminho base; FFI/process/dtoa ligam
              libc sob demanda (por uso). GC com free-list{" "}
              <span className="font-mono">kof_free_head</span> +{" "}
              <span className="font-mono">kof_gc_collect</span> mark-sweep real + auto-collect +
              runtime podado por alcançabilidade ({" "}
              <span className="font-mono">kof build --print-sizes</span>). FFI{" "}
              <span className="font-mono">extern</span> com callbacks nativos via trampoline gerado{" "}
              <span className="font-mono">kof_cb_tramp_&lt;desc&gt;</span> (M1 completa, 11/10 — só
              callback com retorno <span className="font-mono">String</span> segue{" "}
              <span className="font-mono">FFI001</span>). Entity-history do ORM
              (createHistory/save/delete_recorded + consulta) também roda aqui em asm puro desde a
              0.6.4 (13/10).
            </p>
          </Card>

          <Card title="Script — KofScript" status="available">
            <p>
              <span className="font-mono">KofScript (.ks, REPL)</span> — target de execução direta:{" "}
              Kof puro no <span className="font-mono">MESMO frontend</span>, executado pelo{" "}
              <span className="font-mono">KofInterpreter</span> (IR) sem emitir bytecode nem fork de
              JVM. Não é JavaScript — <span className="font-mono">let/const/async/fn</span> não
              existem (dão <span className="font-mono">PARSE085</span>).
            </p>
            <Ascii className="mt-4">{`Kof (.ks)
  ↓
 Kof IR (MESMO frontend)
  ↓
 KofInterpreter (sem compilar)
  ↓
 Execução direta`}</Ascii>
          </Card>

          <Card title="Web — KofJS" status="available">
            <Ascii className="mb-4">{`Kof
  ↓
 KofJS
  ↓
 ES Modules (ECMAScript 2022+)`}</Ascii>
            O mesmo frontend e a mesma Kof IR geram ES Modules executados na engine JS embarcada
            (GraalJS — sem Node.js nem runtime externo). Classes, herança, List, JSON, exceções,
            kof.io, kof.time, kof.http com fetch async real (spawn + await), servidor web embutido
            (HttpServer via GraalJS + KofJsWebQueue — WEB001 básico fechado 03/09), Long como BigInt
            e concorrência real via async/await/Promise (CONC003) já funcionam. No servidor web: as
            rotas, o `listen` e os helpers de contexto (param/query/header/body/method/path —
            WEB001-T1, 13/09) e o SSE handler-scoped (16/09) estão FECHADOS; a 0.9.0 (25/12) trouxe
            o TLS do servidor (`app.listenSecure(port)` self-signed e `(port, certPem, keyPem)`).
            Residual real: `app.ws` (WebSocket — WEB004) e SNI/mTLS (WEB002). A plataforma web no
            browser é a próxima fase.
          </Card>

          <Card title="Native — riscv64 / aarch64" status="available">
            <p>
              <span className="font-mono">native.risc</span> (riscv64) e{" "}
              <span className="font-mono">native.arm</span> (aarch64) — codegen real em asm puro +
              stdlib sob qemu (JSON, HTTP, spawn/await, String, io, db (SQLite real no cross desde
              15/09)/orm, GC/dtoa/canais; MySQL/MariaDB wire só no x86-64 — cross recusa DB001 com
              honestidade, assim como schemes sem wire). kof.media é JVM-only (MEDIA001/003). Três
              defeitos de reclaim do GC cross corrigidos 11/10 (§602); callbacks FFI cross via
              trampoline (mesma fonte roda JVM, riscv64 e aarch64 byte-for-byte); MCU/riscv32
              planeado.
            </p>
            <Ascii className="mt-4">{`Kof IR
  ↓
 NativeBackend (riscv64/aarch64)
  ↓
  ELF (qemu)
  ↓
  qemu`}</Ascii>
          </Card>

          <Card title="Native — macOS (native.mac)" status="in-development">
            <p>
              Um terceiro shell nativo: <span className="font-mono">native.mac</span> (MACOS_X64)
              entrou na matriz na lab em 03/12 e <strong>saiu na release 0.9.0 (25/12)</strong> — o{" "}
              <span className="font-mono">kof-cli-0.9.0.jar</span> do macOS x86_64 carrega o target;
              o que o fecho do #1135 declarou como fronteira é a EXECUÇÃO de um programa compilado
              para native.mac em hardware Apple — ela segue <strong>Em desenvolvimento</strong>. O
              target compartilha o mesmo emissor x86-64 e costura{" "}
              <span className="font-mono">kof_plat_*</span> com o perfil Mach-O + libSystem
              implícito no target, e o ratchet da costura em zero. A linkagem Mach-O real acontece
              no próprio host Linux via toolchain zig (artefato MH_MAGIC_64 contra a libSystem); sem
              toolchain a recusa é a honesta NATIVE004. <span className="font-mono">kof run</span>{" "}
              fora de um host Apple recusa pelo nome — executar pede um runner macos-14 real. A face
              arm64 já saiu do papel no lab: o texto real do native.arm é traduzido e montado como
              Mach-O arm64 pela toolchain zig — restando linkar e rodar, que pedem a costura arm64
              primeiro. No perfil macOS: FFI/extern recusam com NATIVE006 e DB/ORM com DB001;
              concorrência, pow e sockets funcionam pela libSystem.
            </p>
          </Card>

          <Card title="KofC — C subset" status="available">
            <p>
              <span className="font-mono">kof c</span> — subset de C (
              <span className="font-mono">int</span> globals,{" "}
              <span className="font-mono">void</span> funcs,{" "}
              <span className="font-mono">if/while/*(int*)/&amp;</span>) → ELF
              x86-64/riscv64/aarch64 (C1–C4 cross).
            </p>
            <Ascii className="mt-4">{`C subset
  ↓
KofCcompiler
  ↓
ELF x86_64
  ↓
Native`}</Ascii>
          </Card>

          <Card title="Android" status="available">
            <p>
              Variante do backend JVM: <span className="font-mono">kof build --target android</span>{" "}
              gera projeto com host em Kof; <span className="font-mono">--apk</span> standalone
              (aapt2/d8/zipalign/apksigner direto da CLI) + release signing com{" "}
              <span className="font-mono">--keystore</span>.{" "}
              <span className="font-mono">spawn</span> usa platform threads (ART sem virtual threads
              — AND001 fechado); a UI roda no WebView KofJS. Gaps{" "}
              <span className="font-mono">AND00x</span> nomeados em compile-time.
            </p>
            <Ascii className="mt-4">{`Kof IR
  ↓
JvmBackend (release 21)
  ↓
APK`}</Ascii>
          </Card>
        </div>
      </Section>

      <Section
        index="02"
        eyebrow="Posicionamento"
        title="Kof não é um transpiler."
        lead="Não existe uma etapa em que Kof vira Java e depois pede ajuda ao javac."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <Ascii label="o que Kof não é">{`Kof → Java → javac → JVM`}</Ascii>
          <Ascii label="o que Kof é">{`Kof
 ↓
Compiler
 ↓
Kof IR
 ↓
Backend
 ↓
Target`}</Ascii>
        </div>
      </Section>

      <Section
        index="03"
        eyebrow="Memória"
        title="Você escreve código. O runtime cuida da memória."
        lead="O código Kof não deve mudar apenas porque foi compilado para Native. Nada de malloc, free, ponteiros ou lifetimes manuais."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <CodeBlock
            filename="user.kf"
            code={`class User(
    String name
)

main() {
    var user = User("Mel")
    println(user.name)
}`}
          />
          <div className="grid gap-4">
            <Card title="JVM" status="available">
              Utiliza o garbage collector da JVM.
            </Card>
            <Card title="Native GC" status="available">
              GC nativo com free-list e <span className="font-mono">kof_gc_collect</span>{" "}
              (mark-sweep real) + runtime podado por alcançabilidade. A abstração de memória
              pertence à plataforma.
            </Card>
          </div>
        </div>
      </Section>
    </main>
  );
}
