// Compila cada entrada pública do pacote como um projeto consumidor faria:
// instala o pacote (link em node_modules de uma pasta temporária) e importa
// por "pkg:mantis-style/…". Falha se algum import não resolver ou não compilar.
import { mkdtempSync, mkdirSync, readdirSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import * as sass from "sass";

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const projeto = mkdtempSync(join(tmpdir(), "mantis-style-teste-"));
mkdirSync(join(projeto, "node_modules"));
symlinkSync(raiz, join(projeto, "node_modules", "mantis-style"), "dir");

const parciais = (pasta) =>
  readdirSync(join(raiz, "scss", pasta))
    .filter((f) => f.startsWith("_") && f.endsWith(".scss") && f !== "_index.scss")
    .map((f) => `pkg:mantis-style/scss/${pasta}/${f.slice(1, -5)}`);

const casos = [
  ["bundle completo", `@use "pkg:mantis-style";`],
  ["core", `@use "pkg:mantis-style/core";`],
  ["utilities", `@use "pkg:mantis-style/utilities";`],
  ["tools (sem CSS)", `@use "pkg:mantis-style/scss/tools" as ms; .x { padding: ms.space(mini); color: ms.v(content-title); }`],
  ["configuração com prefixo", `@use "pkg:mantis-style" with ($prefix: "ms-", $enable-auto-dark-mode: false, $utilities-disabled: ("opacity"));`],
  ["sobrescrita de tokens", `@use "pkg:mantis-style" with ($theme-light-overrides: ("promote": #0a7cff, "select-arrow": #333));`],
  ["sem tema escuro", `@use "pkg:mantis-style/core" with ($enable-dark-mode: false);`],
  ["breakpoints escolhidos", `@use "pkg:mantis-style" with ($utility-breakpoints: ("lg", "md"));`],
  ["um breakpoint só", `@use "pkg:mantis-style/utilities" with ($utility-breakpoints: ("md"));`],
  ...["base", "layout", "components", "utilities"].flatMap((pasta) =>
    parciais(pasta).map((url) => [url.replace("pkg:mantis-style/", ""), `@use "${url}";`]),
  ),
];

const importador = new sass.NodePackageImporter(projeto);
let falhas = 0;
for (const [nome, fonte] of casos) {
  try {
    sass.compileString(fonte, { importers: [importador], url: new URL(`file://${projeto}/teste.scss`) });
    console.log(`ok     ${nome}`);
  } catch (erro) {
    falhas++;
    console.error(`FALHOU ${nome}\n${erro.message}\n`);
  }
}

rmSync(projeto, { recursive: true, force: true });
console.log(`\n${casos.length - falhas}/${casos.length} imports compilaram.`);
process.exit(falhas ? 1 : 0);
