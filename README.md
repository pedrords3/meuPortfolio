# Portfólio — Pedro Rodrigues

Site publicado em **https://pedrords3.github.io/meuPortfolio/** (GitHub Pages, branch `main`).

HTML, CSS e JavaScript puros: sem build, sem dependências além de Google Fonts e Bootstrap Icons (CDN).

## Estrutura

```
index.html                     página única (PT/EN)
assets/
  css/main.css                 identidade visual e layout
  js/main.js                   animações, idioma, modais e player da música
  js/projetos.js               mídias de cada projeto (galeria "Mídias")
  img/                         foto de perfil e ícone
  audio/four-years-on.mp3      música autoral (player discreto no rodapé)
  projetos/<projeto>/          banners, prints e vídeos de cada projeto
  projetos/sem-contexto/
    telas/                     prints da versão para PC
    evolucao/                  prints do protótipo e do desenvolvimento
    video/                     vídeo dos bastidores no editor + capa
  projetos/karaoke/            Cantoria (karaokê)
    telas/                     prints do player e do Estúdio
    video/                     vídeos de uso + capas + player-loop.mp4 (loop sem som da vitrine)
```

Os originais em alta resolução ficam em `SemContexto Midias/` e `Cantoria Midias/`, que estão no `.gitignore`
e não vão para o site. O site usa cópias em JPG reduzidas e vídeos recomprimidos (H.264, ~1,2–1,6 Mbps),
porque o GitHub recusa arquivos acima de 100 MB.

## Foco em clientes

A página fala com o dono de pequena empresa, nesta ordem: topo (oferta + WhatsApp), Sobre (a apresentação),
Trabalhos (Tecgebras em destaque, depois Agenda Clínica, Controle Financeiro, sistemas internos e Hextech),
Serviços, Contato e, no fim, os projetos autorais (Sem Contexto e Cantoria) e Habilidades.

**WhatsApp:** o número fica só em `WHATSAPP`, no topo de `assets/js/main.js`. Todo link com
`data-whats="orcamento"` recebe o número e a mensagem pronta de `WHATS_MSG` (em PT ou EN, conforme o idioma).
O `href` escrito no HTML é só o reserva para quando o JavaScript não roda. Os links ficam só no cabeçalho,
no topo, no Contato, no rodapé e no botão fixo (`.whats-fab`), que aparece depois que o topo sai da tela.

**O que não vai para o site:** `Corporativos Midias/` (no `.gitignore`, só na máquina) guarda os prints e
vídeos dos sistemas internos. Eles mostram a marca e dados da empresa, então o portfólio só descreve esses
projetos, sem imagem e sem o nome da empresa.

## Cantoria

Vitrine no topo da seção Projetos (`#cantoria`): vídeo em loop, os três vídeos, as telas, recursos e stack.
Todos os botões abrem a galeria `karaoke` de `projetos.js` pelo `data-index`, então a ordem dos itens importa
(0–2 vídeos, 3–8 imagens). O loop só baixa e toca quando aparece na tela e não toca com "reduzir movimento".

## Textos e idioma

O texto em português fica no próprio HTML; a versão em inglês vai no atributo `data-en`
do mesmo elemento. O botão PT/EN troca um pelo outro e lembra a escolha no navegador.

## Adicionar mídias a um projeto

Edite `assets/js/projetos.js`. Cada item tem `type` (`'video'` ou `'image'`), `title` e
`description` em `{ pt, en }`, `path` e, para vídeos, `thumbnail`. O botão que abre a galeria
usa `data-project="<chave>"`.

## Sem Contexto

O jogo tem site próprio: **https://pedrords3.github.io/sem-contexto/**. É de lá que os jogadores
abrem a versão web e baixam a versão para PC, então o portfólio só aponta para esse site
(botão "Conhecer o jogo") e mostra os prints e os bastidores do desenvolvimento.

A release `v1.0.0` deste repositório (`SemContexto3D-Windows.zip`) continua publicada, mas o
portfólio não aponta mais para ela.
