# Currículo

Site pessoal de Rafael Toccolini, desenvolvedor de software sênior: [rafaeltoccolini.com](https://rafaeltoccolini.com/)

## Tecnologias

- HTML, CSS e JavaScript puros, sem frameworks nem build
- Layout editorial com as fontes Newsreader e IBM Plex Mono (Google Fonts)
- Layout de tela fixa: à esquerda quem sou; no centro, uma árvore desenhada em SVG que é a navegação do site. Cada ponta de galho é uma seção e abre um painel à direita (no celular, em tela cheia), e do galho aberto brotam os itens daquela seção. Sem JavaScript, vira uma página única que rola normalmente
- A árvore é gerada por código com aleatoriedade fixa (orgânica, mas igual a cada visita), cresce com animação de traço e se redesenha em qualquer tamanho de tela
- Tema claro e escuro: segue o sistema do visitante, e a escolha manual fica salva no navegador
- Português e inglês: o português fica no HTML, e as traduções em inglês ficam em `assets/js/i18n.js` (chaves `data-i18n`)
- Layout responsivo

## Estrutura

- `index.html`: conteúdo da página
- `assets/css/styles.css`: estilos e paleta de cores (variáveis em `:root`)
- `assets/js/main.js`: troca de tema, painéis (cada seção abre por `#hash`, Esc e o botão voltar funcionam) e botão de copiar e-mail
- `assets/js/tree.js`: árvore de navegação (layout, crescimento, brotos de cada seção a partir dos elementos com `data-leaf`)
- `assets/js/i18n.js`: troca de idioma (também aceita `?lang=en` ou `?lang=pt` na URL)
- `assets/pdf/`: currículos em PDF (PT e EN)
- `assets/img/og.png`: imagem de prévia (1200×630) usada quando o link é compartilhado
- `404.html`: página de "não encontrado" no mesmo visual (o GitHub Pages usa automaticamente)
- `robots.txt` e `sitemap.xml`: para os buscadores indexarem o site

Visitas contadas com [GoatCounter](https://www.goatcounter.com/) (sem cookies), no painel `rafaeltoccolini.goatcounter.com`.
