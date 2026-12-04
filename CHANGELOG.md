# Changelog

## 1.1.0 — 2026-12-04

Quem atualiza da 1.0.0 não precisa mexer no HTML nem na configuração. Única atenção: CSS próprio que estiliza o tooltip (veja Correções).

### Novidades

- `$utility-breakpoints`: escolhe quais breakpoints geram variantes responsivas. O padrão (`null`) gera todos, como antes. Com `("lg", "md")`, o bundle minificado cai de 101 KB para 80 KB (gzip de 16,8 KB para 14,3 KB).
- Novos tokens: `select-arrow` (gera `--ms-select-icon`, uma por tema), `switch-knob` e `promote-hover`.
- Nova utilidade `min-h-dvh`.

### Correções

- A seta do `select` e a bolinha do `switch` seguem o tema. No tema escuro, a seta deixa de ficar escura demais.
- Tooltip (`data-tooltip`) passa do `::after` para o `::before`: em `check`, `radio` e `switch`, não apaga mais o desenho do componente. CSS próprio que mirava `[data-tooltip]::after` precisa mirar `::before`.
- Casca de app, `body` e `modal` usam `100dvh`/`90dvh` depois de `100vh`/`90vh`, para caber na tela do celular com a barra do navegador visível. Navegadores sem `dvh` continuam com `vh`. `h-screen` e `min-h-screen` não mudam.
- O hover do `btn-promote` troca o fundo pelo token `promote-hover`, como os outros botões, em vez de escurecer o botão inteiro com `filter`.

### Documentação

- Seção "Tamanho do CSS": medidas por configuração, imports parciais e PurgeCSS com extrator que preserva classes como `md:p-mini`.
- Tooltip acessível e onde ele não vale; o que `aria-disabled` e `.is-disabled` fazem num botão.
- Limitação do mixin `dark` dentro de trecho `data-theme="light"`.
- Quais utilidades de espaçamento usam propriedades lógicas e quais usam físicas.

### Build

- `sass` fixado em 1.108.2.
- `npm test` compila cada entrada pública do pacote, e o CI confere se o `dist` corresponde ao SCSS.

## 1.0.0 — 2026-11-16

Primeira versão, extraída do `mpanel/mpanel.css`.

- Tokens em mapas Sass, emitidos como variáveis CSS `--ms-*`, com tema claro, escuro e automático (pelo sistema operacional).
- Reboot com todos os elementos HTML nativos.
- Layout: `container` e casca de app (`app`, header, sidebar recolhível, off-canvas no mobile).
- 26 componentes: botão, card, formulário, check/radio/switch, tag/badge/dot, chip, abas, nav, breadcrumb, tabela, lista, paginação, progresso, alerta, avatar, divisor, acordeão, terminal, spinner/skeleton/vazio, menu, modal, drawer, toast, tooltip, prose/link.
- Gerador de utilidades configurável, com variantes responsivas desktop-first (`lg:`, `md:`, `sm:`, `xl:`).
- Configuração por `@use … with (…)`: prefixo de classes, sobrescrita de tokens e remoção de grupos de utilidades.
- Bundles: completo, core e utilities, cada um em versão expandida e minificada.
