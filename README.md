# Órbita – Guia do Sistema Solar

Website desenvolvido para a disciplina **Introdução ao Desenvolvimento Web** (UNEMAT, 2026.2), usando apenas HTML, CSS e JavaScript.

## Sobre o projeto

- **Objetivo:** apresentar os oito planetas do Sistema Solar de forma simples e visual, com curiosidades de cada um e uma ferramenta interativa.
- **Público:** estudantes e curiosos sobre astronomia.
- **Funcionalidade em JavaScript:**
  - **Calculadora de peso:** o visitante informa o peso e escolhe um planeta, e o site mostra quanto ele pesaria lá. Valida campo vazio, texto, zero, negativo e valores muito altos.
  - **Filtro de planetas:** mostra apenas planetas rochosos, gasosos ou de gelo.

## Integrantes e contribuições

| Integrante | Contribuição |
|---|---|
|  Artur Becker  | Cabeçalho, menu de navegação, seção de apresentação e rodapé (HTML e CSS) |
|  Mateus Giovani | Cartões dos planetas: estrutura HTML, textos e imagens com texto alternativo |
|  Matheus Malaquias | CSS: Grid, responsividade, estados `:hover`/`:focus`, pseudoelemento e estilo de impressão |
|  Manuela Wentz | JavaScript: calculadora de peso, filtro de planetas e formulário |

## Estrutura de arquivos

```
index.html
css/style.css
js/script.js
img/  (ilustrações dos planetas em SVG)
README.md
```

## Recursos de HTML e CSS aplicados

- Estrutura semântica: `header`, `nav`, `main`, `section`, `article`, `footer`.
- Seletores de elemento, classe, atributo (`nav a[href^="#"]`, `.card[data-tipo="gasoso"]`) e combinadores (`.card > h3`, `.dados li + li`).
- Flexbox no cabeçalho, menu, filtros, formulário e rodapé.
- CSS Grid na grade de planetas.
- Media queries para celular (até 600px) e computador (a partir de 900px).
- `:hover` e `:focus` nos links, botões e campos.
- Pseudoelemento `::before` como selo de tipo em cada cartão.
- `position: sticky` no menu e `position: absolute` no selo do cartão.
- `@media print` que oculta o menu e os controles e mantém o conteúdo legível.
