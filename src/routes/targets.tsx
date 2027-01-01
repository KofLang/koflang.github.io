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
              ELF x86-64 com runtime asm próprio, sem libc no caminho base; FFI/process/dtoa ligam
              libc sob demanda (por uso). GC com free-list{" "}
              <span className="font-mono">kof_free_head</span> + mark-sweep{" "}
              <span className="font-mono">kof_gc_collect</span>, auto-collect e runtime podado por
              alcançabilidade (<span className="font-mono">kof build --print-sizes</span>). FFI{" "}
              <span className="font-mono">extern</span> com callbacks nativos via trampoline gerado{" "}
              <span className="font-mono">kof_cb_tramp_&lt;desc&gt;</span>; só callback com retorno{" "}
              <span className="font-mono">String</span> segue{" "}
              <span className="font-mono">FFI001</span>. Entity-history do ORM
              (createHistory/save/delete_recorded + consulta) também roda aqui em asm puro desde a
              0.6.4.
            </p>
          </Card>

          <Card title="Script: KofScript" status="available">
            <p>
              <span className="font-mono">KofScript (.ks, REPL)</span>: target de execução direta,
              Kof puro no <span className="font-mono">MESMO frontend</span>, executado pelo{" "}
              <span className="font-mono">KofInterpreter</span> (IR) sem emitir bytecode nem fork de
              JVM. Não é JavaScript: <span className="font-mono">let/const/async/fn</span> não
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

          <Card title="Web: KofJS" status="available">
            <Ascii className="mb-4">{`Kof
  ↓
 KofJS
  ↓
 ES Modules (ECMAScript 2022+)`}</Ascii>
            O mesmo frontend e a mesma Kof IR geram ES Modules executados na engine JS embarcada
            (GraalJS, sem Node.js nem runtime externo). Classes, herança, List, JSON, exceções,
            kof.io, kof.time, kof.http com fetch async real (spawn + await), Long como BigInt e
            concorrência real via async/await/Promise (CONC003) já funcionam. No servidor web, o{" "}
            <span className="font-mono">KofJsWebServer</span> raw-socket serve HTTP, SSE, WebSocket
            e TLS numa porta: rotas, listen, helpers de contexto (WEB001-T1) e SSE handler-scoped
            estão fechados, TLS desde a 0.9.0, <span className="font-mono">app.ws</span> (WebSocket)
            desde a RC-1 (#1158) e SNI, mTLS e reloadTls desde a RC-3 (#1159). Residuais: os limites
            declarados do SSE single-thread (WEB003). Kof.media e app.serveDir com Range rodam no JS
            desde a RC-3. A plataforma web no browser é a próxima fase.
          </Card>

          <Card title="Native: riscv64 / aarch64" status="available">
            <p>
              <span className="font-mono">native.risc</span> (riscv64) e{" "}
              <span className="font-mono">native.arm</span> (aarch64): codegen real em asm puro +
              stdlib sob qemu (JSON, HTTP, spawn/await, String, io, db com SQLite real no cross
              desde 15/09, orm, GC/dtoa/canais). MySQL/MariaDB wire só no x86-64: o cross recusa
              DB001 com honestidade, assim como schemes sem wire. kof.media: Video e Audio rodam;
              Image e Mic seguem MEDIA001/003 e app.serveDir é WEB005. Três defeitos de reclaim do
              GC cross corrigidos em 11/10 (§602); callbacks FFI cross via trampoline (mesma fonte
              roda JVM, riscv64 e aarch64 byte-for-byte). MCU/riscv32 e Cortex-M: 40/40 sob qemu
              (issue #1162 fechada em 01/01).
            </p>
            <Ascii className="mt-4">{`Kof IR
  ↓
 NativeBackend (riscv64/aarch64)
  ↓
  ELF (qemu)
  ↓
  qemu`}</Ascii>
          </Card>

          <Card title="Native: macOS (native.mac)" status="in-development">
            <p>
              Um terceiro shell nativo: <span className="font-mono">native.mac</span> (MACOS_X64)
              entrou na matriz na lab em 03/12 e saiu na release 0.9.0 (25/12); o{" "}
              <span className="font-mono">kof-cli-1.0.0-RC-3.jar</span> do macOS x86_64 carrega o
              target. A execução de um programa compilado para native.mac em hardware Apple segue{" "}
              <strong>Em desenvolvimento</strong> (M-7). O target compartilha o mesmo emissor x86-64
              e costura <span className="font-mono">kof_plat_*</span> com o perfil Mach-O +
              libSystem implícito, com o ratchet da costura em zero. A linkagem Mach-O real acontece
              no host Linux via toolchain zig (artefato MH_MAGIC_64 contra a libSystem); sem
              toolchain a recusa é a honesta NATIVE004. <span className="font-mono">kof run</span>{" "}
              fora de um host Apple recusa pelo nome. A face arm64 já é traduzida e montada como
              Mach-O arm64 pela toolchain zig; linkar e rodar pedem a costura arm64 primeiro. No
              perfil macOS: FFI/extern recusam com NATIVE006 e DB/ORM com DB001; concorrência, pow e
              sockets funcionam pela libSystem. O workflow M-7 roda a bateria nativa nos runners
              macOS do GitHub Actions (macos-15 x86_64 e macos-latest arm64): 74/78 em cada, com 4
              testes host-ELF nomeados.
            </p>
          </Card>

          <Card title="KofC: C subset" status="available">
            <p>
              <span className="font-mono">kof c</span>: subset de C (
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
              <span className="font-mono">spawn</span> usa platform threads (ART sem virtual
              threads; AND001 fechado); a UI roda no WebView KofJS. Gaps{" "}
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
