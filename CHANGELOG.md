# Changelog

## Não publicado

- Novo token `promote-hover`. O hover do `btn-promote` troca o fundo por ele, como os outros botões, em vez de escurecer o botão inteiro com `filter` (que também alterava o texto).
- README: o mixin `dark` não desliga num trecho `data-theme="light"` dentro de página escura; para cor, use os tokens.
- Nova configuração `$utility-breakpoints`: escolhe quais breakpoints geram variantes responsivas. O padrão (`null`) gera todos, como antes. Com `("lg", "md")`, o bundle minificado cai de 101 KB para 80 KB (gzip de 16,8 KB para 14,3 KB).
- README: como reduzir o CSS (breakpoints, imports parciais e PurgeCSS com extrator para `md:`) e quais utilidades de espaçamento usam propriedades lógicas.
- Tooltip (`data-tooltip`) passa do `::after` para o `::before`. Num elemento que já usava `::after`, como `check`, `radio` ou `switch`, o tooltip não substitui mais o desenho do componente. CSS próprio que mirava `[data-tooltip]::after` precisa mirar `::before`. O README explica como deixar o tooltip acessível.
- README: o que `aria-disabled` e `.is-disabled` fazem e não fazem num botão.
- A seta do `select` e a bolinha do `switch` seguem o tema. Novos tokens: `select-arrow` (gera a variável `--ms-select-icon`, uma por tema) e `switch-knob`. No tema escuro, a seta deixa de ficar cinza-escura.
- Casca de app, `body` e `modal` usam `100dvh`/`90dvh` depois do `100vh`/`90vh`, para caber na tela do celular com a barra do navegador visível. Navegadores sem `dvh` continuam com `vh`.
- Nova utilidade `min-h-dvh`. `h-screen` e `min-h-screen` continuam com `100vh`.
- `sass` fixado na versão 1.108.2 para o build.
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
