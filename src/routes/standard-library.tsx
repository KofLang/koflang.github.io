import { createFileRoute } from "@tanstack/react-router";
import { Ascii, Section, StatusBadge, type Status } from "@/components/kof/primitives";

export const Route = createFileRoute("/standard-library")({
  head: () => ({
    meta: [
      { title: "Standard Library — Kof" },
      {
        name: "description",
        content:
          "A stdlib da Kof: coleções com Map/Set, enum, strings, kof.io, JSON, kof.web, kof.db, kof.orm, kof.mq, cliente HTTP, kof.security, kof.validation, kof.observability, kof.supervisor, KofPy/KofR, FFI e Buffer disponíveis; migração COBOL (kof legacy/KofBOL) e libs oficiais (ZIP/GZIP/TAR + GzipWriter, sha256File, stats/svg/sentinel/audit/bio/experiments); gaps por target nomeados em compile-time.",
      },
      { property: "og:title", content: "Standard Library — Kof" },
      {
        property: "og:description",
        content:
          "Complexidade que pode ser resolvida pela plataforma não deveria virar dependência.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://koflang.github.io/standard-library" },
    ],
    links: [{ rel: "canonical", href: "https://koflang.github.io/standard-library" }],
  }),
  component: StdlibPage,
});

const capabilities: { name: string; status: Status; note: string }[] = [
  {
    name: "coleções",
    status: "available",
    note: "List<T>, listOf, Map<K,V> e Set<T> nos três targets; no Native, asm próprio (COL001 fechado).",
  },
  {
    name: "enum",
    status: "available",
    note: "values(), valueOf() e name() com == por conteúdo nos três targets; switch exaustivo verificado em compile-time (SEM031).",
  },
  {
    name: "strings (kof.strings)",
    status: "available",
    note: "API completa mais kof.strings: escapeJson/unescapeHtml, conversores de palavra (toCamel/Pascal/Snake/Kebab), isAlpha/isNumeric, pad/repeat/capitalize, portados para os 5 alvos. Desde a RC-3, matches/replaceAll/replaceFirst rodam nos alvos completos via motor regex em Kof puro (REGEX001/REGEX002 no dialeto); STR003 resta só para getBytes. Padrões complexos ficam com o Kof.expr.",
  },
  {
    name: "padrões de texto (Kof.expr)",
    status: "available",
    note: "DSL declarativa (0.7.3): classes semânticas (letter/digit/whitespace/word/hex), quantificadores, âncoras e composição por referência, com captures de campos tipados. Roda byte-idêntico ao oráculo nos 4 backends; recusas EXPR001 a EXPR004, nunca fallback. Não é regex: descreve a intenção do padrão; desde a RC-3 os membros regex da String e o validation.matches dinâmico têm motor próprio em Kof puro (REGEX001/REGEX002).",
  },
  {
    name: "arquivos (kof.io)",
    status: "available",
    note: "File, Path e Directory com texto UTF-8 nos três targets; File(p).createNew() atômico desde a 0.7.0 (#854). Na 0.9.0, a JVM ganhou escrita durável anti-TOCTOU (writeTextDurable, fsync, readTextNoFollow); no Native a face recusa NAT006 e no JS, IOJS001.",
  },
  {
    name: "terminal (kof.term)",
    status: "available",
    note: "Chegou na 0.9.0: isTerminal, size, enterRaw/exitRaw, readKey, writeText, cursorTo, hide/show, sobre a FFI da libc sem foreign module no código do usuário. Provado em PTY real no JVM e no Native; sem TTY degrada com TERM001 e no JS recusa FFI001.",
  },
  {
    name: "quantum (kof.quantum)",
    status: "available",
    note: "Computação quântica em Kof puro (libs/quantum, tier experimental) desde a 0.9.0, já na versão 2.0. Cobre qubits, portas binárias e ternárias, simulador vetorial com medição de Born, matrizes de densidade, ruído de Kraus, otimizador e algoritmos (Deutsch-Josza, Grover, QFT, QPE, teletransporte, superdense, Simon), sem FFI nem primitiva nova.",
  },
  {
    name: "JSON",
    status: "available",
    note: "Encode/decode tipado no JVM, JS e nos nativos (riscv64/aarch64 inclusos). Shape errado em json.decode é erro de runtime nomeado JSN006 em qualquer profundidade (#1103, #1128); na 0.9.0, json.encode de record de outro pacote devolve os campos no Native (#1240).",
  },
  {
    name: "HTTP (kof.web)",
    status: "available",
    note: "JVM: web.app(), rotas com path params, servidor embutido, TLS com SNI multi-host, hot-reload de certificado, ACME DNS-01 (WEB008 fora da JVM), mTLS com CA própria, limite de corpo por app (413), app.security() com rate-limit/CORS/headers/session/CSRF/auth/RBAC, OAuth2, WebSocket (app.ws) e SSE (app.sse). KofJS: KofJsWebServer raw-socket com HTTP, SSE, WebSocket e TLS na mesma porta; app.ws fechou na RC-1 (#1158) e SNI, mTLS e reloadTls fecharam na RC-3 (#1159); WEB002 resta só no TLS Native. Native x86-64: HTTP/1.1 em asm com keep-alive, pipelining, path params :id, status/headerSet, SSE (WEB003) e WebSocket (WEB004) desde a RC-1 (#1159); TLS/mTLS seguem WEB002 e o cross riscv64/aarch64 recusa com NAT007. Hardening de headers é opt-in (#1112); app.listen(host, port) liga numa única interface e remoteAddr() lê o peer (#1110, #1114).",
  },
  {
    name: "banco de dados (kof.db)",
    status: "available",
    note: "JDBC com query tipada e transaction {} na JVM e delegate no KofJS; SQLite nativo em todos os targets; MySQL/MariaDB via wire protocol no Native x86-64 (cross recusa DB001). Schemes sem wire (postgres nativo, oracle, mongo no JS/Native) recusam DB001.",
  },
  {
    name: "ORM (kof.orm)",
    status: "available",
    note: "entity, CRUD, where, saveAll, page, deleteAll, migrate e Query DSL (ORM001) na JVM e no Native, SQLite nas duas arquiteturas Native e MySQL via wire só x86-64; MongoDB só na JVM. Entity-history grava revisões INSERT/UPDATE/DELETE com snapshot JSON; no Native x86-64 em asm, JS e cross recusam ORM001 em compile-time.",
  },
  {
    name: "logs (kof.log)",
    status: "available",
    note: "Níveis, JSON estruturado e requestId nos três targets (LOG001 fechado).",
  },
  {
    name: "configuração (kof.config)",
    status: "available",
    note: "Arquivo > env > profile, tipado, com interpolação ${key} nos três targets (CONF001 fechado).",
  },
  {
    name: "tempo (kof.time)",
    status: "available",
    note: "now(), sleep, interval, every()/at(), datas (isLeapYear, daysInMonth, formatDateIso, parseDateIso, tzOffsetSeconds) e formatInstantIso nos 5 alvos. Na 0.9.0, prazos cooperativos (time.deadline, deadlineExpired, deadlineRemaining, cancelDeadline) na JVM/Script/Android; no Native/JS recusa TIME006 e o formatInstantIso no JS/cross recusa TIME005.",
  },
  {
    name: "matemática (kof.math)",
    status: "available",
    note: "Núcleo Double com paridade byte-idêntica nos alvos. floor/ceil e os escalares dabs/dmin/dmax/dclamp/dsign rodam no Native desde a 0.8.0; desde a RC-3 a trig (sin/cos/tan/asin/acos/atan/atan2) roda nos três nativos por shims libm, com toRadians/toDegrees pelas constantes do JDK (MATH001 aposentado). WASI tem floor/ceil e trig fdlibm.",
  },
  {
    name: "interface (kof.ui)",
    status: "available",
    note: "Window, widgets, bind e layout; renderização DOM via KofJS no webview nativo (WebKitGTK) ou browser, com superfície de acessibilidade intent-based (#789).",
  },
  {
    name: "segurança (kof.security)",
    status: "available",
    note: "PBKDF2 (600k), SHA-256/512, HMAC, AES-GCM, ChaCha20 (SECN002 no Native), JWT HS256, secrets, rate limit, sessões, API keys e cookies secure, constant-time e secure by default; no Native, asm x86-64 sem libc.",
  },
  {
    name: "validação (kof.validation)",
    status: "available",
    note: "30+ predicados (required, isEmail, isUrl, inRange, isCpf/Cnpj/Cep, isIpv4/Ipv6/Mac, Luhn, formatadores BR) com violação VAL001. Desde a RC-3, matches com padrão dinâmico roda nos alvos completos (regex em Kof puro no JS/Native; VAL001 aposentado ali, slices MCU mantêm a recusa honesta); dialeto com REGEX001/REGEX002.",
  },
  {
    name: "observabilidade (kof.observability)",
    status: "available",
    note: "health/readiness/liveness, contadores e gauges, requestId e correlationId nos três targets; desde a RC-3, export OTLP/JSON nativo em asm (OBS003 aposentado) e propagação W3C Trace Context (libs/otel/TraceContext.kf: traceparent/parseTraceparent).",
  },
  {
    name: "concorrência (spawn)",
    status: "available",
    note: "Virtual threads na JVM com join implícito, spawn/await com handle tipado, poll/done/cancel/selectAny (0.2.0+). Concorrência real no JS via async/await (CONC003 fechado) e no Native via pthread (CONC001 fechado), incluindo cross riscv64/aarch64.",
  },
  {
    name: "async",
    status: "in-development",
    note: "Assincronismo como parte do runtime: spawn/await já são reais nos alvos; falta o modelo async/await unificado como built-in.",
  },
  {
    name: "testes",
    status: "available",
    note: 'Blocos test "nome" { } + assert; kof test reporta PASS/FAIL por teste nos três targets.',
  },
  {
    name: "gRPC (kof.grpc)",
    status: "available",
    note: "Cliente unary em Kof puro (0.7.3): wire format protobuf verificado contra vetores do protoc real, HPACK, HTTP/2 e o ciclo unary completo (GrpcInteropE2ETest). Na RC-3, fatia 1 do servidor: h2c em Kof puro com unary + server streaming (libs/grpc/Server.kf, GrpcServerE2ETest 1/1) e streamCall/collectAll no cliente; pendentes app.grpc, geração de código a partir de .proto e interop de referência no lado servidor. Codec/frame/HPACK rodam em todo alvo; o dial depende dos sockets da JVM. Gaps nomeados GRPC001 a GRPC008 (ex.: compressão GRPC002, Huffman GRPC004, flow control GRPC005).",
  },
  {
    name: "mensageria (kof.mq)",
    status: "available",
    note: "Pub/sub em memória com filas limitadas (subscribe, publish, queue, push, pop) nos três targets (MQ001 fechado).",
  },
  {
    name: "cliente HTTP",
    status: "available",
    note: "http.get/post/put/delete/status/timeout nos três targets, com https estrito por padrão na JVM; http.insecure() é opt-in e recusa HTTP002 no JS/Native. http.send(method, url, body, headers) devolve kof.http.Response sem throw em 4xx/5xx nos três alvos, incluindo o status nos dois cross desde a 0.9.0 (HTTP003 no JS para a face binária) e o corpo decodificado em UTF-8 tolerante. No Native, https e DNS por nome recusam.",
  },
  {
    name: "cache (kof.cache)",
    status: "available",
    note: "get/set/ttl/delete/clear nos três targets.",
  },
  {
    name: "formatador (kof fmt)",
    status: "available",
    note: "Parser real (KofFormatter), idempotente; kof fmt <file|dir> [-w] reescreve no lugar.",
  },
  {
    name: "processos (kof.process)",
    status: "available",
    note: "process.run (bloqueia) e process.spawn (stdout vivo: readLine/exitCode/alive/kill; stdin /dev/null, write é no-op honesto) na JVM, Native x86+cross e JS; process.exit(code) nos três targets.",
  },
  {
    name: "aleatório (kof.random)",
    status: "available",
    note: "randomInt/randomBoolean nos 5 alvos (getrandom ecall 278 no cross).",
  },
  {
    name: "código (kof.encoding)",
    status: "available",
    note: "base64/base64Url/hex/urlEncode/urlDecode nos 5 alvos (ENC002 fechado).",
  },
  {
    name: "rede (kof.net)",
    status: "available",
    note: "URI parse + fetch nos 6 alvos (NET001 fechado). Sockets (listen/accept/connect/UDP) reais na JVM e nos Native x86-64 e cross riscv64/aarch64; no JS recusa NETN001 em compile-time.",
  },
  {
    name: "identidade (kof.uuid)",
    status: "available",
    note: "uuid.v4 (RFC 4122) + v7 time-ordered (RFC 9562) + isUuid nos 5 alvos; gate cross UUID001 removido.",
  },
  {
    name: "mídia (kof.media)",
    status: "available",
    note: "Image (PNG/JPEG/GIF/BMP), Audio/Mic (WAV), Video (metadados MP4/MOV + streaming) e app.serveDir com Range requests (206/416) na JVM; na RC-3 o KofJS ganhou as pontes host (ImageIO/WAV/MP4/mic e estáticos confinados com Range). Nos nativos, Video e Audio rodam e faltam Image (MEDIA001), Mic (MEDIA003) e app.serveDir (WEB005).",
  },
  {
    name: "supervisão OTP (kof.supervisor)",
    status: "available",
    note: "host puro-Kof: observe-failure, restart individual, restart limit + escalate, stop cooperativo; JVM, Script, todos os Native e JS (OTP001/OTP002 removidos).",
  },
  {
    name: "arrays multidimensionais",
    status: "available",
    note: "new T[a][b] cria todas as dimensões via KofNewMultiArray (MULTIANEWARRAY na JVM, Array.newInstance no interp, kofMultiArray no JS).",
  },
  {
    name: "interop Python (KofPy)",
    status: "available",
    note: "Engine real sobre python3 -u -c e RPC linha-JSON com json.decode<T> tipado (stateless replay): callInt/Double/Bool/String/Json + timeout/cancel na JVM, Native x86-64 e cross riscv64/aarch64; JS e Script certificados no CI. Em Android/MCU/riscv32 recusa INTEROP005.",
  },
  {
    name: "interop R (KofR)",
    status: "available",
    note: "Engine real sobre Rscript --vanilla -e com a mesma face do KofPy (callInt/Double/Bool/String/Json + timeout/cancel); InteropRE2ETest 10/10 no CI.",
  },
  {
    name: "migração COBOL — kof legacy (KofBOL)",
    status: "available",
    note: "Plataforma de legado (0.6.5): kof legacy <copybook> gera contrato Kof a partir de copybook fixo (PIC X/9, OCCURS, 88, REDEFINES); libs/legacy em Kof puro com fixed-width, EBCDIC CP037, COMP-3, adapter com return-codes como dado, transporte, mensageria/batch e transações. Limites nomeados LEG001 a LEG019; kof compare faz o teste diferencial Java↔Kof.",
  },
  {
    name: "bibliotecas oficiais (libs)",
    status: "available",
    note: "Pacotes em Kof puro no padrão da stdlib. libs/archive: leitor ZIP, GZIP, TAR/ustar com nomes longos GNU e .tar.gz por composição; desde a 0.6.10, leitura incremental de ZIP; GzipWriter/ZipWriter com DEFLATE desde a 0.7.3; extractTo sem race desde a 0.7.0 (#854). libs/security: sha256File (#853). A onda 0.7.1 somou stats, svg, sentinel, audit, bio e experiments (runs/métricas/parâmetros sobre kof.db); a 0.7.2 levou o bio a um DAG real de kof.workflow e o main fechou o plano com audit/Observability, sentinel/LogPump e sentinel/Http (sentinelHttp como middleware observador). A 0.8.0 publicou libs/linalg sobre OpenBLAS (dscal, axpy, gemm via cblas_dgemm) e libs/net/Pcap sobre libpcap real. Provas E2E por face no CI (JVM+Native).",
  },
  {
    name: "FFI (extern)",
    status: "available",
    note: 'extern "<lib>" + library(): ABI escalar direto nos 3 nativos (SysV/LP64/AAPCS64, spill de ≥9 args, String↔char*, void/Bool/Float); JVM e Native com structs record by-value, T[]→ptr, String[]→char** e Buffer(U8) INOUT; callbacks bind no JVM, JS host, Native x86-64 e cross. O que não for bindável recusa FFI001/FFI002 na linha da declaração.',
  },
  {
    name: "buffer (Buffer U8)",
    status: "available",
    note: "buffer.alloc, Buffer.bytes(), println(Buffer): Buffer[cap] zero-filled; token FFI B para INOUT copy-in/copy-back nos 3 nativos e na JVM.",
  },
];

function StdlibPage() {
  return (
    <main>
      <Section
        index="01"
        eyebrow="Standard Library"
        title="E se construir software não exigisse um ecossistema inteiro de cerimônia?"
        lead="Kof pretende tornar operações comuns parte da própria plataforma. Nada abaixo é apresentado como pronto sem estar marcado como tal."
      >
        <div className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2">
          {capabilities.map((c) => (
            <div key={c.name} className="bg-surface p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-mono text-sm">{c.name}</h3>
                <StatusBadge status={c.status} />
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{c.note}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        index="02"
        eyebrow="Filosofia"
        title="Complexidade pertence à plataforma."
        lead="Não queremos esconder complexidade atrás de abstrações infinitas. Queremos eliminar complexidade desnecessária."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <Ascii label="hoje">{`language
+
framework
+
ORM
+
HTTP library
+
JSON library
+
DI
+
messaging
+
async framework
+
testing framework
+
configuration framework
+
...`}</Ascii>
          <Ascii label="kof">{`language
+
stdlib
+
runtime`}</Ascii>
        </div>
      </Section>
    </main>
  );
}
