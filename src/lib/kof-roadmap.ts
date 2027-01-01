/**
 * kof-roadmap — dados únicos do roadmap (usados pela página /roadmap e pelo
 * card da home), curados a partir do estado real do Kof4j (CHANGELOG +
 * backend-parity). "Concluído" é agrupado por era da linguagem; "Em
 * desenvolvimento" e "Planejado" listam só frentes abertas e issues nomeadas.
 */
export type RoadmapEra = { label: string; hint: string; items: string[] };

export const concluidoEras: RoadmapEra[] = [
  {
    label: "Fundação",
    hint: "0.1.x–0.2.x · 25/08 → 04/09",
    items: [
      "Compilador próprio: lexer, parser, AST, sistema de tipos, análise semântica e Kof IR",
      "Backends JVM e Native (x86-64) desde a fundação",
      "Classes, records, herança, interfaces, construtores, exceções e generics (erasure)",
      "Coleções List/Map/Set com map/filter/reduce; enum e switch exaustivo (SEM031)",
      "Pattern matching (`case String s`, destructuring) e null safety básica (`String?`)",
      "Módulos multi-arquivo (`import a.b.C`)",
      "CLI: `kof build`, `run`, `serve`, `test`, `bench`, `debug`, `fmt`; LSP com diagnostics, hover, completion e rename",
      "KofScript: REPL e execução direta pelo KofInterpreter no mesmo frontend",
      "KofC: subset de C → ELF (`kof c`)",
      "kof.web na JVM (rotas, middleware, WebSocket RFC 6455 e SSE) e accept loop HTTP/1.1 no Native",
      "kof.db (JDBC, SQLite nativo, `transaction {}`) e kof.orm (entity, CRUD, migrate, Query DSL)",
      "kof.log, kof.config, kof.mq, kof.security v1, kof.validation, kof.observability e kof.ui",
      "Cliente HTTP (JVM, JS e Native) e TLS/HTTPS via `web.listenSecure` na JVM",
      "spawn/await na JVM (virtual threads) e concorrência real no JS (CONC003)",
      "Native GC com free-list `kof_free_head` + mark-sweep `kof_gc_collect`; ponto flutuante real (FLT001)",
      "Package manager MVP (`kof deps`, Maven Central) e releases multiplataforma",
    ],
  },
  {
    label: "Expansão",
    hint: "0.3.x–0.4.x · 05/09 → 23/09",
    items: [
      "Native riscv64/aarch64 (`native.risc`/`native.arm`): codegen asm puro e stdlib sob qemu (NATIVE002); SQLite cross fechado 15/09",
      "kof.math (núcleo Double nos 5 alvos), kof.time, kof.uuid (v4 e v7), kof.random, kof.encoding e kof.strings",
      "kof.security: ChaCha20 (RFC 8439, JVM+JS), TLS com certificado próprio e cookies secure; kof.media (JVM)",
      "kof.supervisor: OTP core puro-Kof (restart, limits, stop cooperativo) em JVM+Script+Native+JS",
      "kof.web no KofJS (servidor web próprio, hoje `KofJsWebServer` raw-socket) e fetch async; app.security() + OAuth2 resource server na JVM",
      "Sobrecarga top-level e de método (SEM047/SEM057/SEM061); null safety ampliada; pattern matching com guardas; Long = BigInt no JS",
      "Android: `--target android` e `--apk` standalone (AND001 fechado)",
      "Concorrência completa: awaitTimeout, cancel cooperativo, selectAny, channel<T>, scheduler every/cancel",
      "kof.net: URI parse + fetch (NET001) nos 6 alvos e sockets listen/accept/connect/UDP no Native",
      "kof new (esqueletos), `kof build --fat` e arrays multidimensionais `new T[a][b]`",
      "GC auto-collect no Native (§260 G-6a) e runtime pruning por alcançabilidade",
    ],
  },
  {
    label: "0.5.0-beta",
    hint: "mergeada em main 27/09",
    items: [
      "SQLite em todos os targets; MySQL/MariaDB wire na JVM e Native x86-64; ORM cross sobre SQLite; MongoDB real só JVM/Android (DB001 no JS/Native)",
      "KofPy e KofR: engines reais com timeout e cancel",
      "memory-safety: ownership pass + O-03 clear-null; Kofmd + `kof md check/format`",
      "secrets + makealive; LSP com 32 namespaces; FFI structs ABI + callbacks JS",
      "supervisor OTP em todos os Native; GC/dtoa/canais/io/ssh/time/pow multiarch",
      "tree-shaking, workflow runner e debug info DWARF cross",
      "0.5.0-beta finalizada e mergeada em main (27/09)",
    ],
  },
  {
    label: "Linha 0.6.x",
    hint: "11/10 → 01/11",
    items: [
      "0.6.0: sealed + switch exaustivo (SEM080/SEM081), variância out/in (SEM082), interop.schema(R), callbacks FFI no Native x86-64 e cross, GC cross corrigido (§602)",
      "auto-cascade por commit: lab→testing→stable→prerelease com guarda fail-closed (11/10)",
      "0.6.1 a 0.6.10: dez patches pela auto-cascade em ~21 dias",
      "0.6.2+: kof.orm entity-history (revisões INSERT/UPDATE/DELETE com snapshot JSON)",
      "0.6.4: `for (var c in s)` sobre String (Char nos 4 alvos) e `case Tipo ->` nu",
      "0.6.5: KofBOL (migração COBOL com `kof legacy` + libs/legacy); entity-history completo no Native x86-64",
      "0.6.6: libs/archive com GzipWriter (RFC 1952) e leitor TAR (ustar)",
      "0.6.7 e 0.6.8: WASI ganha strings (fatia F), classes (CLASS-1→CLASS-2j) e GC-1/2/3",
      "0.6.9 e 0.6.10: ZipReader incremental sobre DEFLATE retomável; try/catch e math.pow no WASI",
      "kof.math.pi/e/tau com fold para literal double (COMP001 fechado); kof.net sockets cross (NET002 aposentado, 02/10; NETN001 no JS)",
      "kof.ui accessibility: superfície intent-based (#789)",
    ],
  },
  {
    label: "Linha 0.7.x",
    hint: "02/11 → 15/11",
    items: [
      "0.7.0 (02/11): menor por ordem da mantenedora; a linha 0.6.x encerra na 0.6.10",
      "0.7.1 (04/11): TLS de produção na JVM com SNI multi-host (`web.secureHost`/`listenSecure`), hot-reload e cliente ACME (DNS-01, emissão real contra Pebble); `http.insecure()` opt-in recusa HTTP002 no JS/Native",
      "0.7.1: seis libs universais em Kof puro (stats, svg, sentinel, audit, bio, experiments)",
      "0.7.2 (05/11): `await`/`spawn` sem operando dão PARSE041 nomeado; `libs/bio/Workflow.kf` monta o pipeline QC como DAG real de `kof.workflow`",
      "0.7.3 (15/11): zero 1.0-blocks abertos; Kof.expr completo (DSL declarativa de padrões de texto nos 4 backends), gRPC unary em Kof puro (interop provada contra grpcio), `kof.http.Response` (http.send sem throw), `remoteAddr()`, `app.listen(host, port)`, `app.use` corrigido (PR #1092), headers de hardening opt-in e middleware sentinela",
      "0.7.3: contrato de embedding do KofScript concluído (docs/kofscript-embedding-plan.md) e gates 0–4 do kof-esp8266 na release",
      "libs/archive: DEFLATE puro (LZ77) e GzipWriter/ZipWriter método 8; `import archive.Zip` compila no JS (#995/#993)",
    ],
  },
  {
    label: "0.8.0",
    hint: "19/11",
    items: [
      "0.8.0 publicada nas 4 plataformas (tag `24c99bd31`, 248 commits desde a 0.7.3), no 3º dispatch",
      "#1134 fechado por implementação: SIGBUS do aarch64 resolvido pelo redesign de alinhamento de SP (`NativeAarch64SpAligner`)",
      "FFI pointer-heavy completa: `Handle` opaco (token H), copy-out de array nos 4 alvos nativos, libs/linalg BLAS níveis 1–3 sobre OpenBLAS e libs/net/Pcap.kf no truth test da libpcap",
      "Mitigação do CVE-2026-114938 (kof4shell) ligada por default (`-XX:-UseBASE64Intrinsics`); modo `KOF_ASAN` para sanitizers nos binários nativos",
      "kof.math MATH-D: floor/ceil e escalares dabs/dmin/dmax/dclamp/dsign nos 3 nativos (#1169); `String.split` literal em todo alvo (D-SPLIT-LITERAL)",
      "Estado honesto na publicação: 3 1.0-blocks abertos (#1135, #1172, #1173)",
    ],
  },
  {
    label: "0.8.1",
    hint: "23/11",
    items: [
      "0.8.1 publicada nas 4 plataformas (tag `a51b656af`, 362 commits desde a 0.8.0), no 3º dispatch; as duas recusas anteriores foram bugs do CI da release (#1193, #1194)",
      "Native no macOS do M-2 ao M-6: allocator sobre a libSystem, TLS por pthread key (a recusa NATIVE005 some), sincronia no ulock do Darwin e stat/rede/io/relógio pela costura",
      "`kof run --target wasi` executa o módulo sob host WASI (wasmtime ou node:wasi); `math.cos` no WASI; `Buffer` como tipo nominal; `http.send().status()` com runtime no Native x86-64 (§1198)",
      "Estado honesto na publicação: catorze 1.0-blocks abertos e nomeados",
    ],
  },
  {
    label: "0.9.0",
    hint: "25/12 → 31/12",
    items: [
      "0.9.0 publicada em 25/12 nas 4 plataformas como pré-release; corte final não-pré-release em 31/12 (linux-x86_64, macos-x86_64 e windows-x86_64 às 00:32–00:33Z, macos-arm64 às 01:00Z)",
      "kof.quantum 1.0+2.0: aritmética complexa, qubits/qutrits, simulador por vetor de estado, Deutsch-Jozsa/Grover/QFT; matrizes de densidade, ruído de Kraus, tomografia, QPE, Simon e teletransporte",
      "kof.term: terminal sobre FFI da libc (isTerminal, size, raw mode, readKey, cursor); sem TTY degrada com TERM001 e no JS recusa FFI001",
      'Servidor local seguro na JVM: `app.listenSecure(host, port)`, mTLS com CA própria (`app.listenSecureMtls`), `app.configure("maxBodyBytes", n)` → 413, prazos cooperativos (`time.deadline`) e escrita durável (`File.writeTextDurable`)',
      "Também na 0.9.0: `main(args)` recebe argv no nativo (#1231), `formatInstantIso` byte-idêntica no Native x86-64, `charAt` O(1) com cache ASCII (#1237), TLS no servidor KofJS, keep-alive e pipelining no `kof.web` x86-64 e flip 15.4 (frontend web padrão da CLI vira WASI)",
      "ZERO 1.0-blocks na publicação: 23 issues fechadas entre 17:33Z e 22:07Z de 24/12, incluindo #1135 (macOS) e #1208 (importações transitivas)",
    ],
  },
  {
    label: "1.0.0-RC-1",
    hint: "31/12",
    items: [
      "1.0.0-RC-1 publicada em 31/12 nas 4 plataformas (linux-x86_64, macos-arm64, macos-x86_64, windows-x86_64) como release não-pré-release; selo Latest do GitHub em `kof-1.0.0-RC-1-macos-x86_64`",
      "Corte da main `1f635d8a3` (árvore certificada `90ddb127f`, run `52900021692`): suíte completa STABILITY GREEN 8768/0F/0E/497S e golden 348/348; promoções nos PRs #1272–#1275",
      "WebSocket (`app.ws` + `wsSend`/`wsMessage`, `NativeWebWs`, RFC 6455) e SSE handler-scoped (`app.sse`, `NativeWebSse`) no servidor nativo x86-64: WEB003 e WEB004 fechados no x86-64 (#1159)",
      "WebSocket no servidor KofJS (`app.ws` sobre `KofJsWebServer` raw-socket, RFC 6455): último residual web do JS fechado (#1158)",
      "Elvis `a ?: b` (#1108): lado esquerdo avaliado uma única vez (`ExpressionElvisLowerer`) e tipagem própria no left-chamada; token ELVIS pinado (D-ELVIS)",
      "Fixes no Native x86-64: free-list por classe de tamanho (#1257/#1258), pacing do GC por bytes alocados (#1256/#1265), `indexOf`/`lastIndexOf` lineares (#1263), `contains` sem ler além do fim (#1269), UTF-8 inválido com paridade JVM (#1267) e JSON decode de `List<String>`/`List<Record>` (#1238)",
      "Re-medições Énois e known-bugs em 31/12: §1206, §1241, §1244, §1269 e §1293–§1297 fechados (contagem viva 17 → 5); §1192 (soname nu resolve por `$kof.install.dir/lib`) e §1209 (entrada solta coleta irmãos do diretório sem import)",
      "0.9.0 completada: `kof-0.9.0-macos-arm64` publicado como estável em 31/12 01:00Z, fechando as 4 plataformas da 0.9.0",
      "D-RELEASE-AUTONOMY registrada: o agente pode cortar e publicar patch release com gate de qualidade",
    ],
  },
  {
    label: "1.0.0-RC-3",
    hint: "01/01",
    items: [
      "Pré-release datada `kof-1.0.0-RC-3+2027.01.01-*` publicada em 01/01 nas 4 plataformas (18:55Z–19:05Z; Release run `53183289352`); VERSION 1.0.0-RC-3 no lab (`a451fdeb0`); o selo Latest segue em `kof-1.0.0-RC-1-macos-x86_64`",
      "D-1.0-SCOPE-CLOSE (ordem da mantenedora, 01/01): 100% das abas Em desenvolvimento e Planejado do site viram superfície 1.0, prevalecendo sobre D-1.0-EDGES e a cláusula RC-sem-feature-nova; #1159, #1160, #1162 e #1163 reclassificadas 1.0-blocks; a auto-hospedagem (B6) fica fora da 1.0 e segue em `future/PLAN-BOOTSTRAP`",
      "Known-bugs vivos 5 → 0: §755, §756, §757 e §761 corrigidos (bateria AV1/AVIF 58 classes verde: CDF de partição de borda adaptada, paleta-como-predição, chroma relativo ao tile, caso skip conforme) e §1182 corrigido (admissão WASI aceita chamadas fora de `_start`)",
      "A3–A6, A9–A13 concluídos: contrato 1.0 da stdlib congelado (37 namespaces / 332 membros / 324 assinaturas); debugger verificado 52/52 (JS mantém a recusa honesta); KofJS com SNI, mTLS e reloadTls; FFI JS Handle 'H'/'PH', pcap com sondas offline, BAM em Kof puro, poisson/geometric, SVG, BLAS copy-out e key-store 5.2 (`keys.*` sobre JCA, D-KEYS-STORE-0101); decompiler 251/251 + PostDom 6/6; trig no Native (MATH001 aposentado); regex em Kof puro no JS/Native (VAL001 aposentado ali; STR003 só para getBytes)",
      "B1, B2, B5, B7 e B8 concluídos: Language Reference re-sincronizada à linha 1.0.0-RC; conformidade lote 5 (107 casos travados, gate rc=0); OTel OTLP/JSON nativo + traceparent W3C (OBS003 aposentado); MCU/riscv32 + Cortex-M 40/40 sob qemu e registry `kof deps` + `kof deploy --publish` (46 testes) com #1162 fechada; #1160 fechada",
      "#1276 corrigida (`kof test` JVM divide suítes acima de 50 testes em chunks, LargeTestSuiteE2ETest 5/5); B4 fatia 1: servidor gRPC h2c em Kof puro com unary + server streaming (`GrpcServerE2ETest` 1/1); A14 fatia JS: kof.media e `app.serveDir` com Range no KofJS",
      "M-7 workflow nos runners macOS do GitHub Actions (macos-15 x86_64 e macos-latest arm64): 74/78 em cada runner, 4 testes host-ELF nomeados; executar em hardware Apple segue pendente",
      "Estado honesto na publicação: 2 1.0-blocks abertos (#1159, #1163) e zero known-bugs vivos; o exit gate da 1.0 segue aberto (D-1.0-STABILITY-100)",
    ],
  },
];

export const emDesenvolvimento: string[] = [
  "Exit gate da 1.0 em aberto (D-1.0-STABILITY-100): zero known-bugs vivos (contagem 5 → 0) e 2 issues 1.0-blocks abertas (#1159, #1163) após D-1.0-SCOPE-CLOSE; a auto-hospedagem (B6) ficou fora da 1.0 por decisão da mantenedora e segue em `future/PLAN-BOOTSTRAP`",
  "Linha 1.0.0-RC: RC-3 no lab (`a451fdeb0`, VERSION 1.0.0-RC-3) com pré-release datada publicada em 01/01 nas 4 plataformas; o selo Latest segue em `kof-1.0.0-RC-1-macos-x86_64`; o corte da linha RC segue até o exit gate fechar",
  "kof.web no Native (#1159): faltam TLS/mTLS no x86-64 (WEB002) e o servidor no cross riscv64/aarch64 (NAT007, SSE/WS seguem WEB003/WEB004); ACME/TLS WEB008 segue JVM-first e `http.insecure()` mantém HTTP002 por desenho",
  "Native macOS (`native.mac`): workflow M-7 nos runners macOS do GitHub Actions (74/78 em macos-15 x86_64 e macos-latest arm64; 4 testes host-ELF nomeados); executar em hardware Apple segue pendente; no perfil macOS, FFI/extern dão NATIVE006 e DB/ORM dão DB001",
  "Kof WASM/WASI: flip 15.4 pousado (WASI é frontend); §1182 corrigido; residual GC-4 (coletor staged) tentado e revertido (parede de exatidão da SIM, parque D-gated); cola de host do browser (fase 5) planejada",
  "kof.media no Native (A14): no JS, media e `app.serveDir` com Range já rodam; nos três nativos faltam Image (MEDIA001), Mic (MEDIA003) e `app.serveDir` (WEB005); Video e Audio já rodam",
];

export const planejado: string[] = [
  "Full web platform (#1163): frontend declarativo, routing, forms e SSR",
  "kof.web gRPC (#1163): fatia 1 pousada (servidor h2c em Kof puro, unary + server streaming); faltam `app.grpc`, geração de código a partir de `.proto` e interop de referência no lado servidor; cliente unary desde a 0.7.3",
  "Auto-hospedagem (#1163): adiada para fora da 1.0 pela mantenedora em 01/01 e mantida em `docs/development/future/PLAN-BOOTSTRAP`",
];
