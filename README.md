# VCC — Video Command Center

O VCC é um painel de controle para vídeos HTML5 no navegador: velocidade de 0,1× a 16×, atalhos de
teclado personalizáveis, loop A→B, marcadores, Picture-in-Picture, volume, ajustes de imagem (brilho,
rotação, zoom) e controle de páginas com vários vídeos. Funciona no YouTube e na maioria dos sites com vídeo.

Está disponível como **extensão para Firefox**, **extensão para Chrome** (e Edge) e **userscript
para Tampermonkey**, todos gerados a partir do mesmo código, em **português (pt-BR)** e
**inglês (en-US)**, com **tema claro e escuro**.

> O VCC é um controle pessoal de reprodução. Ele **não** baixa vídeos, não extrai streams, não remove
> anúncios, não contorna paywalls e não interfere em proteções de conteúdo (DRM). Também não coleta
> nem envia dados.

- [Recursos](#recursos)
- [Instalação](#instalação)
- [Como usar](#como-usar)
- [Barra de controle](#barra-de-controle)
- [Página de configurações](#página-de-configurações)
- [Idioma e tema](#idioma-e-tema)
- [Permissões e privacidade](#permissões-e-privacidade)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Desenvolvimento](#desenvolvimento)
- [Publicar uma nova versão](#publicar-uma-nova-versão)
- [Contribuições e licença](#contribuições-e-licença)
- [Changelog](CHANGELOG.md)

---

## Recursos

**Velocidade**
- De 0,1× a 16×, com passo configurável ou presets de 1× a 4× (teclas 1 a 7).
- Alternância rápida para 2× e volta à velocidade normal.
- Tempo restante do vídeo na velocidade atual e a hora em que ele termina.
- Segurar uma tecla para acelerar (2× por padrão) e voltar ao normal ao soltar.
- A velocidade é reaplicada quando o player a reinicia (troca de vídeo, anúncio, play).
- Cada aba mantém a própria velocidade. A última velocidade usada no site vale para as próximas páginas
  abertas nele.

**Atalhos de teclado**
- Avançar/voltar (passo curto e passo longo), quadro a quadro, velocidade, volume, mudo e painel sem
  tirar a mão do teclado.
- Todos os atalhos podem ser trocados, globalmente ou só para um site.
- Tecla 0: play/pause do vídeo principal.

**Barra de controle**
- Modos visível, só alertas (padrão: aparece só quando você usa um atalho) e oculta.
- Posição automática, dentro do vídeo, no canto escolhido (padrão), ou livre, arrastável pela alça ⋮⋮.
- Uma barra só ou uma barra em cada vídeo, cada uma controlando o próprio vídeo.
- Roda do mouse sobre a barra muda a velocidade ou o volume.
- Aparece também em tela cheia.

**Extras**
- Loop A→B, Picture-in-Picture e cópia do timestamp atual.
- Marcadores: guarde momentos (ou trechos em loop) de um vídeo, com nome, e pule entre eles.
- Retomar de onde parou, por site.
- Captura do quadro atual como imagem PNG.
- Brilho, contraste, saturação e inversão de cores.
- Rotação em passos de 90°, zoom de até 5× (com escolha da parte visível) e espelhamento.
- Páginas com vários vídeos: escolha o principal, aplique os controles a alguns ou a todos, oculte,
  silencie ou remova cada um.
- Estatísticas da sessão (tempo assistido, tempo economizado) e verificação de compatibilidade.
- Tema claro e escuro (ou automático, seguindo o sistema), com contraste de leitura ≥ 4,5:1.
- Página de configurações completa (extensão), com ajustes por site.
- Backup das configurações em arquivo (exportar e importar), inclusive entre navegadores.

## Instalação

### Firefox

- **Loja da Mozilla (addons.mozilla.org):** em análise. O link será adicionado aqui quando for
  aprovado.
- **Teste temporário** (some ao fechar o Firefox): gere o build (veja [Desenvolvimento](#desenvolvimento)),
  abra `about:debugging#/runtime/this-firefox`, clique em *Carregar extensão temporária* e escolha
  `dist/firefox/manifest.json`.

Requer Firefox 140 ou mais recente (Firefox para Android 142).

### Chrome e Edge

- **Chrome Web Store:** ainda não publicado.
- **Sem a loja:** gere o build, abra `chrome://extensions` (ou `edge://extensions`), ative o
  *Modo do desenvolvedor*, clique em *Carregar sem compactação* e escolha a pasta `dist/chrome`.

### Tampermonkey

Com o Tampermonkey instalado, abra o link abaixo e confirme a instalação:

https://raw.githubusercontent.com/ofeliper/vcc-video-command-center/main/dist/userscript/vcc.user.js

O Tampermonkey verifica atualizações nesse mesmo endereço.

> As configurações da extensão e do Tampermonkey ficam em lugares separados; instalar um não leva as
> configurações do outro.

## Como usar

1. Abra uma página com vídeo e clique no ícone do VCC na barra de ferramentas.
2. Se o menu pedir, permita o acesso ao site (só nele ou em todos os sites).
3. Ligue **Controles de vídeo** para aquele site.

A qualquer momento, a tecla **H** abre o painel. Sem ativar o site, ele mostra um botão para ativá-lo.

### Painel (tecla H)

Na extensão, o painel reúne só os controles do vídeo aberto: reprodução (velocidade, avanço, quadro a
quadro), áudio, navegação (loop A→B, marcadores, retomada, PiP, timestamp, captura), imagem (filtros,
rotação, zoom, espelho) e opacidade, barra de controle, vídeos na página e sessão. O botão **⚙ Configurações** no
rodapé abre a página de configurações. No Tampermonkey, que não tem página de configurações, o painel
também traz atalhos, preferências (tema, idioma, incrementos), sites ativos e dados salvos.

### Imagem: filtros, rotação, zoom e espelho

Em **Painel → Imagem**:

- **Brilho, contraste, saturação e inversão de cores** valem para todos os vídeos da página.
- **Rotação:** **⟲ 90°** e **⟳ 90°** giram no sentido anti-horário e horário; **normal** desfaz. A
  imagem girada é ajustada para caber no mesmo espaço do player. Com **Lembrar a rotação neste
  site**, os próximos vídeos do site já abrem girados.
- **Zoom:** de 100% a 500%, em passos de 25%. Com zoom, as setas de **Mover a imagem** escolhem a
  parte visível. Serve para cortar faixas pretas ou aproximar um detalhe.
- **Espelhar:** inverte a imagem na horizontal.
- **restaurar imagem** desfaz tudo de uma vez.

Rotação, zoom e espelho valem para os vídeos selecionados, são só visuais (o arquivo não muda) e, fora
a rotação lembrada, duram até recarregar a página. O que passar da área do player é recortado, para
não cobrir o resto da página. Os controles do próprio site não giram, e no Picture-in-Picture o
navegador mostra o vídeo sem essas mudanças.

### Marcadores, loop salvo e retomada

Em **Painel → Navegação avançada**:

- **Marcadores:** *marcar este momento* guarda o ponto atual do vídeo; dê um nome se quiser. Clique no
  tempo para voltar a ele, ou use *anterior* / *próximo*. Com um loop A→B ativo, **salvar loop** guarda
  o trecho; ao clicar nele depois, o loop volta a valer.
- **Retomar de onde parou:** ligado por site. Ao reabrir um vídeo, ele volta ao ponto em que você
  parou (vale para vídeos de 1 minuto ou mais; se o próprio site já retomar, o VCC não interfere).
- **capturar quadro:** salva o quadro atual como PNG, já com a rotação e o espelho. Vídeos protegidos
  (DRM) e alguns servidos de outro domínio não podem ser lidos pelo navegador; nesses casos aparece o
  aviso "bloqueado".

Marcadores e posições ficam salvos só no seu navegador, por site. Cada vídeo é identificado por um
resumo (hash) do endereço da página mais a duração, e não pelo endereço em si. Para apagar:
**configurações → Sites → Posições e marcadores salvos**.

### Vídeos dentro de iframes (cursos, players incorporados)

Muitas plataformas de treinamento e cursos (Moodle, conteúdo SCORM/Articulate) e players incorporados
(Vimeo, Kaltura, Brightcove, Panopto…) mostram o vídeo dentro de um *iframe*, uma página dentro da
página, muitas vezes de outro domínio. O VCC funciona também nesses casos:

- **Ativação:** ativar o site da plataforma basta; o vídeo dentro do iframe usa a ativação e as
  configurações (velocidade, atalhos, opacidade…) do site da aba. Também funciona ativar só o domínio
  do player.
- **Atalhos e painel:** funcionam com o foco na página ou dentro do player. Com o foco na página, o
  comando vai para o maior vídeo da aba. O painel (H ou *Abrir painel* no menu do ícone) abre junto
  do vídeo, dentro do iframe.
- **Barra:** aparece sobre o vídeo, dentro do iframe.
- **Janelas sobre a página:** quando o player abre o vídeo numa janela por cima do site (como a Apple
  TV), a barra e o painel aparecem dentro dela.
- **Iframes dentro de iframes** (netos da página) também funcionam.
- **Acesso:** o VCC precisa de acesso também ao domínio de cada player. Com acesso a todos os sites,
  isso já está liberado. Com acesso só a alguns sites, o menu do ícone avisa quantos sites com vídeos
  incorporados estão sem acesso; **Permitir todos** libera todos de uma vez (a página é recarregada) e
  **Ver domínios** mostra a lista. Iframes que estão dentro de um iframe ainda sem acesso só aparecem
  depois que ele for liberado, então o aviso pode voltar uma segunda vez com eles.

### Menu do ícone (extensão)

- Mostra se o VCC tem acesso ao site atual e pede a permissão quando falta. Se ela for recusada,
  explica como liberar depois (botão de extensões da barra ou *Gerenciar extensão → Permissões*).
- **Abrir painel**: o mesmo que a tecla H, em qualquer site.
- **Atalhos de teclado**: liga ou desliga todos os atalhos do VCC no site atual.
- Avisa quando a página tem vídeos de outros sites (iframes, inclusive dentro de iframes) sem acesso:
  **Permitir todos** e **Ver domínios**.
- **Controles de vídeo**: liga ou desliga o VCC no site atual (vale na hora, sem recarregar).
- **Tema** e **Idioma**.
- **⚙ Configurações**: abre a página de configurações.
- No rodapé, o acesso liberado (todos os sites ou só os escolhidos) e a versão.

### Atalhos padrão

| Tecla | Ação |
|---|---|
| S / D | Diminuir / aumentar velocidade |
| R | Voltar para 1× |
| G | Alternar 2× |
| Z / X | Voltar / avançar (10 s por padrão) |
| Shift+Z / Shift+X | Voltar / avançar o passo longo (60 s por padrão) |
| , / . | Quadro anterior / próximo quadro (pausa o vídeo) |
| Q / E | Diminuir / aumentar volume |
| M | Mudo |
| V | Modo da barra de controle (visível → só alertas → oculta) |
| H | Abrir / fechar o painel |
| 0 | Play / pause do vídeo principal *(fixo)* |
| 1 a 7 | Presets 1×, 1,25×, 1,5×, 1,75×, 2×, 3×, 4× *(fixos)* |

Ações que vêm **sem tecla** (escolha as suas em **configurações → Atalhos**): acelerar enquanto a
tecla estiver pressionada, girar 90° (anti-horário / horário), aumentar / diminuir o zoom, espelhar,
capturar o quadro, adicionar marcador e marcador anterior / próximo.

Nos sites ativados, uma tecla usada pelo VCC não chega ao site, para a mesma tecla não fazer duas
coisas (por exemplo, `,` e `.` no YouTube).

**Quando os atalhos não agem** (a tecla fica com o site):
- enquanto você digita: campos de texto, caixas de busca, editores e campos dentro de componentes
  (shadow DOM), como os formulários do Google Cloud;
- em sites ativados, enquanto não há vídeo na aba (o H continua abrindo o painel);
- em sites onde você desligou **Atalhos de teclado** (menu do ícone, página de configurações ou, no
  Tampermonkey, *Painel → Comportamento*): ali o VCC não usa nenhuma tecla, nem o H;
- na extensão, o H em sites **não ativados**, a não ser que você ligue *Configurações →
  Comportamento → Tecla do painel em sites não ativados*. O painel sempre abre pelo menu do ícone. No
  Tampermonkey, que não tem menu do ícone, essa opção vem ligada.

Os atalhos não disparam enquanto você digita em campos de texto. Troque qualquer um na
**página de configurações → Atalhos** (globais) ou **→ Sites** (só para um site). No Tampermonkey,
em **Painel → Atalhos de teclado**.

## Barra de controle

A barra mostra a velocidade e o volume e tem botões para voltar, avançar, velocidade, volume e painel.
As opções ficam no **painel → Barra de controle** e na **página de configurações → Aparência**:

- **Modo:** *visível* (sempre na tela), *só alertas* (padrão: aparece por um instante quando você usa
  um atalho ou botão) ou *oculta*. A tecla **V** alterna entre eles.
- **Posicionar automaticamente:**
  - *ligado* (padrão): a barra fica dentro do vídeo e o acompanha ao rolar a página ou redimensionar.
    Escolha o canto: em cima ou embaixo × esquerda, centro ou direita.
  - *desligado*: a barra fica onde você quiser na tela; arraste pela alça **⋮⋮** da esquerda.
    A posição é salva por site.
- **Opacidade:** padrão de 80% para a barra e 100% para o painel. Ajuste no **painel → Imagem** (muda o
  padrão, ou o valor do site se ele tiver um próprio) ou na página de configurações.
- **Duração do alerta:** 700 ms por padrão (página de configurações → Aparência).
- **Uma barra em cada vídeo** (requer o posicionamento automático): cada vídeo da página ganha a
  própria barra, que controla só aquele vídeo. Os atalhos de teclado continuam valendo para os vídeos
  selecionados no painel.
- **Roda do mouse sobre a barra** (ligada por padrão): girar sobre o volume muda o volume; no resto da
  barra, a velocidade.

**Tela cheia:** a barra e o painel aparecem também em tela cheia. Na maioria dos players (YouTube e
outros com controles próprios) eles funcionam como fora dela. Quando o que entra em tela cheia é o
próprio vídeo (controles nativos do navegador), a barra aparece por cima dele, mas em alguns
navegadores não recebe cliques; os atalhos de teclado continuam funcionando.

## Página de configurações

Na extensão, abra pelo **menu do ícone → ⚙ Configurações**, pelo **painel → ⚙ Configurações** ou
pelo gerenciador de extensões (*Opções*). Ela tem:

- **Aparência:** tema, opacidade padrão da barra e do painel, opções da barra de controle e duração do
  alerta.
- **Idioma.**
- **Atalhos:** os atalhos globais (clique na tecla para trocar; ✕ remove).
- **Comportamento:** incrementos de velocidade, volume e avanço, passo longo e velocidade ao segurar a
  tecla.
- **Sites:** adicionar um site e, para cada site, ativar/desativar, velocidade e volume salvos,
  opacidade própria (ou a padrão), posição da barra, rotação lembrada, retomar de onde parou, apagar
  posições e marcadores, atalhos próprios e apagar as configurações do site.
- **Dados:** ver, copiar e apagar os dados salvos; **backup** (exportar todas as configurações para um
  arquivo e importar de volta, o que substitui as atuais); restaurar atalhos ou todas as configurações.
- **Sobre:** versão, código-fonte, suporte, privacidade e contato.

As mudanças são salvas na hora e aplicadas imediatamente nas abas abertas.

## Idioma e tema

O VCC tem interface em **português (pt-BR)** e **inglês (en-US)**, e tema **claro** e **escuro**.

- **Automático (padrão):** o idioma segue o do navegador (português → pt-BR; qualquer outro → en-US)
  e o tema segue o do sistema.
- **Escolha manual:** no **menu do ícone**, na **página de configurações** e, no Tampermonkey, em
  **Painel → Preferências**.

As opções de idioma aparecem no próprio idioma ("Português (Brasil)", "English"), para facilitar a
troca de volta mesmo sem entender o idioma atual. As escolhas valem para todos os sites e são
aplicadas na hora; na extensão, também nas abas já abertas.

O nome e a descrição da extensão no gerenciador de extensões seguem sempre o idioma do navegador
(pasta `_locales`), independentemente da escolha acima.

As cores dos dois temas estão em `src/core/shared.js`; o `npm run check` mede o contraste e falha se
algum texto ficar abaixo de 4,5:1 (ou elementos de interface abaixo de 3:1).

### Onde ficam as configurações

Atalhos, velocidade, volume, opacidades, sites ativados e demais preferências ficam no
armazenamento local do navegador (na extensão, `storage.local`; no Tampermonkey, o armazenamento
dele). Sobrevivem a reinícios e atualizações e são apagados ao desinstalar. No Firefox, os dados
ficam ligados ao ID da extensão (`vcc-video-command-center@ofeliper`), que por isso não deve mudar.

Para ver, copiar, apagar, exportar e importar esses dados: **página de configurações → Dados** (no
Tampermonkey, **Painel → Dados salvos e redefinições**). O arquivo exportado é o mesmo nas duas
versões, então dá para levar as configurações do Tampermonkey para a extensão e vice-versa.

Chaves usadas: `vcc_global_<nome>` para as configurações globais (tema, idioma, modo e opções da barra,
opacidades padrão, incrementos, atalhos, sites ativos) e `vcc_<domínio>_<nome>` para as de cada site
(velocidade, volume, mudo, opacidades, posição da barra, atalhos, rotação lembrada, retomada, posições
e marcadores por vídeo).

## Permissões e privacidade

| Permissão | Para quê |
|---|---|
| Acesso a todos os sites (`<all_urls>`) | Carregar a interface do VCC nas páginas (e nos iframes delas, onde ficam players incorporados) para o painel funcionar em qualquer site com vídeo. Os controles só atuam nos sites que você ativar. No Firefox, dá para restringir esse acesso a sites específicos em *Gerenciar extensão → Permissões*, e o menu do ícone pede o acesso ao site atual quando falta. |
| `storage` | Guardar as preferências no navegador. |
| `activeTab` | Deixar o menu do ícone ler o endereço da aba atual quando você clica nele, para mostrar o site e se o VCC tem acesso. |

O VCC não coleta, não envia e não compartilha dados, não tem anúncios nem rastreamento e não
carrega código remoto. Veja a [política de privacidade](PRIVACY.md).

## Estrutura do repositório

```text
src/
  core/
    vcc.js                    Código principal do VCC: barra, painel, controle dos vídeos
    i18n.js                   Traduções pt-BR e en-US e detecção do idioma
    shared.js                 Padrões, atalhos de fábrica e cores dos temas (usado em tudo)
  extension/
    gm-compat.js              Adapta o armazenamento da extensão às funções GM_* do Tampermonkey
    background.js             Abre as configurações; site da aba e mensagens entre página e iframes
    popup/                    Menu do ícone (popup.html, popup.js, popup.css)
    options/                  Página de configurações (options.html, options.js, options.css)
    _locales/                 Nome e descrição da extensão por idioma (en, pt_BR)
  userscript/header.txt       Cabeçalho ==UserScript== (a versão é preenchida pelo build)
manifests/
  base.json                   Manifest comum aos dois navegadores
  chrome.json                 Diferenças do Chrome
  firefox.json                Diferenças do Firefox (ID, versão mínima, coleta de dados)
assets/icons/                 Ícones 16, 32, 48 e 128 px (PNG usados pela extensão)
  source/                     Desenhos originais em SVG: icon.svg (32 px ou mais) e
                              icon-16.svg (versão simplificada para 16 px)
store/
  firefox.md                  Textos da página na loja da Mozilla
  chrome.md                   Textos da página na Chrome Web Store
  screenshots/pt-BR/           Capturas de 1280×800 em português
  screenshots/en-US/           Capturas de 1280×800 em inglês
tools/
  build.js                    Gera dist/ (extensões e userscript)
  package.js                  Gera os zips das lojas em releases/
  check.js                    Checagens antes de publicar
dist/                         Gerado pelo build (fora do git, exceto o userscript)
  chrome/  firefox/
  userscript/vcc.user.js      i18n.js + shared.js + vcc.js num arquivo só. Versionado no git: é daqui
                              que o Tampermonkey instala e atualiza
releases/                     Zips gerados (fora do git)
CHANGELOG.md  PRIVACY.md  package.json
```

**Por que um código só:** a extensão e o userscript usam o mesmo `src/core/vcc.js` (e os mesmos
`i18n.js` e `shared.js`). A extensão
fornece as funções `GM_getValue`/`GM_setValue`/… por meio do `gm-compat.js`, então o código
principal não precisa saber onde está rodando. Uma correção vale para todas as versões.

**Como os manifests são montados:** o build mescla `manifests/base.json` com o arquivo do navegador
(objetos são mesclados; listas e valores simples do arquivo do navegador substituem os da base) e
grava a versão do `package.json`.

**Sem transformação de código:** o build só copia os arquivos e preenche a versão. Não há
minificação, bundler ou motor de templates. Por isso as lojas não exigem o envio do código-fonte
separado.

## Desenvolvimento

Requisito: [Node.js](https://nodejs.org/) 18 ou mais recente. Não há dependências para instalar.

```bash
npm run build          # gera dist/chrome, dist/firefox e dist/userscript/vcc.user.js
npm run check          # sintaxe, manifests, traduções, contraste dos temas e userscript em dia
npm run package        # build + zips em releases/vcc-<navegador>-<versão>.zip
npm run lint:firefox   # verificador oficial da Mozilla (web-ext) sobre dist/firefox
npm run release        # tudo acima em sequência
```

Para testar mudanças, rode `npm run build` e recarregue a extensão (no Firefox, *Recarregar* em
`about:debugging`; no Chrome, o botão de recarregar em `chrome://extensions`) e a página do vídeo.

**Dicas para mexer no código**

- Todo HTML da interface é montado com a tag ``escapeHTML`...` ``, que escapa os valores
  interpolados, e inserido com `setSafeHTML()` / `appendSafeHTML()`. Não use `innerHTML` nem
  `insertAdjacentHTML`: o verificador da Mozilla aponta como alerta e sites como o YouTube bloqueiam
  (Trusted Types).
- **Nenhum texto visível fica direto no código.** Todo texto passa por `t('chave')`, com a chave
  definida em `src/core/i18n.js` **nos dois idiomas** (`{nome}` vira parâmetro:
  `t('ks.copyTo', { domain })`). Para textos com partes em negrito, use `tStrong()`. No menu do
  ícone, use o atributo `data-i18n="chave"` no HTML. O `npm run check` falha se um idioma tiver
  chaves que o outro não tem ou se o código usar uma chave inexistente.
- **Cores só por variáveis de tema.** Use `var(--vcc-text)`, `var(--vcc-surface)` etc. (lista em
  `THEMES`, `src/core/shared.js`), nunca cores fixas; assim os dois temas continuam legíveis.
- `IS_EXTENSION` (em `vcc.js`) decide entre o painel enxuto (extensão) e o completo (Tampermonkey).
- Na extensão, mudanças salvas pela página de configurações, pelo menu ou por outra aba chegam por
  `storage.onChanged` e são aplicadas por `reloadFromStorage()`, que reconstrói a barra e o painel
  (`rebuildBars()`, `rebuildPanel()`) só quando algo mudou.
- Barras: `bars` guarda cada barra (`video` é `null` na barra única). `positionBar()` cuida da posição
  livre e da automática; `flashCB()` mostra os avisos rápidos.
- O menu do ícone conversa com a página por mensagens `VCC_GET_STATUS`, `VCC_OPEN_PANEL`,
  `VCC_TOGGLE_PANEL` e `VCC_SET_SITE_ACTIVE`, tratadas no fim de `src/core/vcc.js`.
- Iframes: o content script roda em todos os frames (`all_frames`). Um iframe pergunta ao script de
  fundo o site da aba (`VCC_FRAME_SITE`) e usa a ativação e as configurações desse site. Página e
  iframes trocam mensagens pelo script de fundo (`VCC_RELAY` → `VCC_RELAYED`, só dentro da mesma
  aba; no Tampermonkey, por `postMessage`): `hello`/`bye` anunciam quem tem vídeo, `action` executa
  um atalho no documento do maior vídeo, `panel` abre o painel lá e `embeds` conta à página principal
  os iframes de cada iframe (para o menu do ícone oferecer acesso aos netos). O menu do ícone fala só com a
  página principal (`frameId: 0`).

## Publicar uma nova versão

1. Atualize a versão (só no `package.json`):
   ```bash
   npm version patch --no-git-tag-version   # 0.7.0 → 0.7.1 (use minor para 0.8.0)
   ```
2. Descreva as mudanças no [CHANGELOG.md](CHANGELOG.md).
3. Gere e verifique tudo:
   ```bash
   npm run release
   ```
   O resultado esperado é `0 errors, 0 warnings` no verificador da Mozilla.
4. Faça commit **incluindo `dist/userscript/vcc.user.js`** e push. O Tampermonkey atualiza a partir
   desse arquivo; o `npm run check` avisa se ele ficou desatualizado.
5. Envie às lojas. Com a [publicação automática](docs/publicacao-automatica.md) configurada, basta
   escrever as notas da loja da Mozilla em `store/release-notes/<versão>.json` antes do push: quando
   a versão do `package.json` muda no `main`, a Action cria a tag `v<versão>`, gera os pacotes, cria a
   Release no GitHub e envia às duas lojas. Para enviar à mão:
   - **Firefox:** em https://addons.mozilla.org/developers/, abra o VCC e envie
     `releases/vcc-firefox-<versão>.zip` como nova versão. Às perguntas sobre ferramentas de build,
     responda **não** (o código não é gerado nem minificado). Use o CHANGELOG nas notas da versão.
   - **Chrome:** no painel da Chrome Web Store, envie `releases/vcc-chrome-<versão>.zip`.

Os textos das páginas das lojas (descrições em português e inglês, tags, comentários do
desenvolvedor e legendas das capturas) e as capturas nos dois idiomas estão em [`store/`](store/).

## Contribuições e licença

Sugestões e correções são bem-vindas, por [issue](https://github.com/ofeliper/vcc-video-command-center/issues)
ou pull request. Antes de enviar um pull request, rode `npm run build` e `npm run check` e inclua o
`dist/userscript/vcc.user.js` gerado.

O VCC é distribuído sob a [licença MIT](LICENSE): pode ser usado, modificado e redistribuído, desde
que o aviso de copyright e a licença sejam mantidos.

## Suporte

Encontrou um problema ou tem uma sugestão? Abra uma
[issue](https://github.com/ofeliper/vcc-video-command-center/issues) informando o site, o navegador
e a versão do VCC. Para assuntos que não cabem numa issue: ofeliper.dev@gmail.com.
