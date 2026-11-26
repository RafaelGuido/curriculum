# Currículo

Site pessoal de Rafael Toccolini, desenvolvedor de software: [rafaeltoccolini.com](https://rafaeltoccolini.com/)

## Tecnologias

- HTML, CSS e JavaScript puros, sem frameworks nem build
- Visual de livro: EB Garamond (Google Fonts) com versaletes e capitulares, papel creme e vermelho de impressão; no tema escuro, "leitura noturna" em sépia
- Capa com uma ilustração do Congresso Nacional em pontilhado (dithering ordenado num canvas), cuja luz segue o cursor
- Sumário com numeração romana; cada seção é um capítulo, com cabeçalho corrido e colofão no final
- Paleta de comandos (Ctrl/⌘+K ou /) para navegar, copiar o e-mail, baixar o CV e trocar tema e idioma
- Tema claro e escuro: segue o sistema do visitante, e a escolha manual fica salva no navegador
- Português e inglês: o português fica no HTML, e as traduções em inglês ficam em `assets/js/i18n.js` (chaves `data-i18n`)
- Responsivo, com `prefers-reduced-motion` respeitado

## Estrutura

- `index.html`: conteúdo da página
- `assets/css/styles.css`: estilos e paleta (variáveis em `:root`)
- `assets/js/main.js`: tema, seção atual, botão de copiar e-mail e paleta de comandos
- `assets/js/book.js`: ilustração da capa e cabeçalho corrido
- `assets/js/i18n.js`: troca de idioma (também aceita `?lang=en` ou `?lang=pt` na URL)
- `assets/pdf/`: currículos em PDF (PT e EN)
- `assets/img/og.png`: imagem de prévia (1200×630) usada quando o link é compartilhado
- `assets/img/favicon.*` e `apple-touch-icon.png`: o monograma "R"
- `404.html`: página de "não encontrado" ("esta página foi arrancada do livro"); o GitHub Pages usa automaticamente
- `robots.txt` e `sitemap.xml`: para os buscadores indexarem o site

Visitas contadas com [GoatCounter](https://www.goatcounter.com/) (sem cookies), no painel `rafaeltoccolini.goatcounter.com`.
