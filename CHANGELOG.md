# Changelog

Todas as mudanças relevantes do VCC. A versão é a mesma para a extensão (Firefox e Chrome) e para o
userscript do Tampermonkey.

## [0.12.0] — 2026-12-27

### Adicionado
- **Atalhos de teclado por site:** nova chave no menu do ícone (e na página de configurações e no
  painel do Tampermonkey). Desligada, o VCC não usa nenhuma tecla naquele site, nem o H.
- **Tecla do painel em sites não ativados** (*Configurações → Comportamento*): na extensão, vem
  desligada; o painel sempre abre pelo menu do ícone. No Tampermonkey continua ligada.
- **Janelas sobre a página:** quando o player abre o vídeo numa janela modal (como a Apple TV), a barra
  e o painel aparecem dentro dela, visíveis e clicáveis. Antes, só apareciam em tela cheia.

### Alterado
- Em sites ativados sem vídeo na aba, as teclas ficam com o site (o H continua abrindo o painel).

### Corrigido
- O H (e outros atalhos) agiam enquanto você digitava em campos de alguns sites, como o Google Cloud:
  campos dentro de componentes (shadow DOM), editores e caixas com `role="textbox"` não eram
  reconhecidos. Também são ignoradas as teclas durante a acentuação (IME).

## [0.11.1] — 2026-12-23

### Alterado
- Aviso de vídeos incorporados no menu do ícone mais direto: diz quantos sites estão sem acesso, com
  **Permitir todos** (libera todos de uma vez) e **Ver domínios (N)**, que abre a lista numa janela.

### Corrigido
- O aviso agora inclui também iframes dentro de iframes (netos da página): cada iframe com o VCC
  ativo conta à página principal quais iframes ele tem.

## [0.11.0] — 2026-12-23

### Adicionado
- **Vídeos dentro de iframes:** plataformas de cursos e treinamentos (Moodle, SCORM/Articulate),
  players incorporados (Vimeo, Kaltura, Brightcove, Panopto) e outras páginas que mostram o vídeo
  num iframe, inclusive de outro domínio e iframes dentro de iframes.
  - O VCC agora roda também dentro dos iframes. O vídeo do iframe usa a ativação e as configurações
    do site da aba; ativar só o domínio do player também funciona.
  - Atalhos com o foco na página vão para o maior vídeo da aba, mesmo dentro de um iframe; o painel
    (H ou *Abrir painel*) abre junto do vídeo. Só ações do VCC passam entre a página e os iframes,
    nunca as teclas digitadas.
  - A barra aparece sobre o vídeo, dentro do iframe; a página principal não mostra uma barra vazia.
  - O menu do ícone avisa quando a página tem players de outros domínios sem acesso e oferece
    **Permitir vídeos incorporados**.
- Iframes de sites não ativados (anúncios, widgets) ficam parados: sem estilos, sem atalhos.

## [0.10.1] — 2026-10-25

### Alterado
- **Velocidade por aba:** mudar a velocidade numa aba não muda mais as outras abas abertas do mesmo
  site. A última velocidade usada continua salva por site e vale para as próximas páginas. A
  velocidade do site definida na página de configurações continua valendo na hora nas abas abertas.
  Sugestão e primeira versão de [@KayhanB21](https://github.com/KayhanB21)
  ([#1](https://github.com/ofeliper/vcc-video-command-center/pull/1)).

### Adicionado
- Licença [MIT](LICENSE), também incluída nos pacotes das lojas e indicada no userscript.

## [0.10.0] — 2026-10-04

### Adicionado
- **Barra e painel em tela cheia.** Na maioria dos players eles funcionam como fora dela; quando o
  próprio `<video>` entra em tela cheia, a barra aparece por cima dele e os atalhos continuam valendo.
- **Zoom** (100% a 500%, com setas para escolher a parte visível) e **espelhamento** do vídeo.
- **Contraste e saturação**, ao lado do brilho.
- **Lembrar a rotação por site** (opcional): os vídeos do site já abrem girados.
- **Quadro a quadro:** `,` e `.` pausam e andam um quadro por vez (a duração do quadro é medida
  durante a reprodução).
- **Passo longo de avanço:** `Shift+Z` / `Shift+X` pulam 60 s (ajustável).
- **Segurar para acelerar:** enquanto a tecla escolhida estiver pressionada, o vídeo vai a 2×
  (ajustável); ao soltar, volta à velocidade anterior.
- **Hora de término** junto do tempo restante ("Termina às 21:40").
- **Marcadores** por vídeo, com nome, e **loop A→B salvo** como marcador.
- **Retomar de onde parou**, ligado por site.
- **Captura do quadro atual** como PNG.
- **Roda do mouse sobre a barra** muda a velocidade ou o volume (pode ser desligada).
- **Backup:** exportar e importar todas as configurações em arquivo, na página de configurações e no
  painel do Tampermonkey (o mesmo formato nos dois).
- Atalhos novos sem tecla de fábrica: acelerar ao segurar, zoom +/−, espelhar, capturar quadro,
  adicionar marcador, marcador anterior/próximo. Atalhos com Shift + letra passam a ser aceitos.

### Alterado
- Uma tecla tratada pelo VCC não chega mais ao site, para não fazer duas coisas ao mesmo tempo.
- A área de avisos da barra tem largura fixa: os botões não mudam de lugar quando o aviso aparece.
- O que passar da área do player com rotação ou zoom é recortado.
- Brilho e inversão de cores são mantidos ao reconstruir o painel.

## [0.9.0] — 2026-10-04

### Adicionado
- **Rotação do vídeo** em passos de 90°, no sentido horário ou anti-horário: botões em
  **Painel → Imagem → Rotação** (⟲ 90°, ⟳ 90° e *normal*) e dois atalhos novos, que vêm sem tecla e
  podem ser escolhidos nas configurações. A imagem girada é ajustada para caber no espaço do player,
  a barra de controle continua dentro dele e mostra o ângulo ("↻ 90°"). Vale para os vídeos
  selecionados e dura até recarregar a página.

## [0.8.0] — 2026-09-29

### Adicionado
- **Página de configurações** (extensão): aparência, idioma, atalhos, comportamento, sites com
  ajustes próprios (ativar, velocidade, volume, opacidade, posição da barra, atalhos, apagar), dados e
  sobre. Abre pelo menu do ícone, pelo painel ou pelo gerenciador de extensões, e as mudanças valem na
  hora nas abas abertas.
- **Tema claro e escuro**, com opção automática que segue o sistema, no painel, na barra, no menu e
  na página de configurações. `npm run check` mede o contraste dos dois temas.
- **Barra de controle:**
  - posicionamento automático dentro do vídeo, no canto escolhido (em cima ou embaixo × esquerda,
    centro ou direita), acompanhando rolagem e redimensionamento;
  - opção de uma barra em cada vídeo, cada uma controlando só o próprio vídeo;
  - alça ⋮⋮ para arrastar a barra no modo livre.
- Menu do ícone com tema, botão de configurações e versão.
- Degradês com setas no topo e no pé do painel quando há mais conteúdo acima ou abaixo.

### Alterado
- Padrões: barra no modo **só alertas**, com alerta de **700 ms**, **posicionada automaticamente**
  dentro do vídeo e com opacidade de **80%**; painel com opacidade de **100%** (quem já tinha
  escolhido mantém o valor).
- A opacidade da barra e do painel pode ser ajustada no painel (seção Imagem) e na página de
  configurações. No painel, ela muda o padrão global, ou o valor do site quando ele tem um próprio.
- Nova paleta com todos os textos em contraste ≥ 4,5:1 (antes o nome do site no topo do painel tinha
  cerca de 2:1) e barra de rolagem visível.
- Na extensão, o painel (tecla H) ficou enxuto, só com os controles do vídeo; as configurações foram
  para a página de configurações. No Tampermonkey, o painel continua completo.
- A barra mostra um aviso rápido ao mudar a velocidade (útil no modo só alertas), e os avisos de
  avançar/voltar incluem a velocidade atual ("+10s · 1.75×"). No modo *oculta*, só a troca de modo
  aparece.
- Ligar ou desligar os controles num site vale na hora, sem recarregar a página.

### Removido
- Opções que apareciam no painel mas não funcionavam: volume boost, normalização de volume, skip de
  silêncio, salvar posição por URL e a chave "Loop A→B" (o loop continua pelos botões A e B).

## [0.7.1] — 2026-09-27

### Corrigido
- Não dava para arrastar a barra de controle: a posição nova era anulada pela proteção de estilo da
  barra (`all: initial !important`) e ela ia parar fora da tela, e essa posição errada ficava salva.
- A posição salva da barra agora é sempre mantida dentro da janela, o que também recupera barras que
  ficaram fora da tela por causa do bug acima.

### Alterado
- Opacidade padrão da barra de controle e do painel: 90% (antes 30% e 75%), para facilitar a
  leitura. Quem já tinha ajustado a opacidade mantém o valor escolhido.

## [0.7.0] — 2026-09-26

### Adicionado
- Interface em inglês (en-US) além de português (pt-BR): painel, barra de controle, menu do ícone,
  alertas e confirmações.
- Idioma automático pelo navegador (português → pt-BR; qualquer outro idioma → en-US), com escolha
  manual em **Painel → Comportamento e idioma** e no rodapé do **menu do ícone**. A troca vale para
  todos os sites e é aplicada na hora, inclusive nas abas já abertas.
- Nome e descrição da extensão traduzidos no gerenciador de extensões (`_locales`).
- `npm run check` confere se os dois idiomas têm os mesmos textos e se toda chave usada existe.

### Alterado
- Novo ícone: botão de play dentro de um medidor de velocidade, com cantos arredondados e versão
  simplificada para 16 px (barra de ferramentas). Fontes em `assets/icons/source/`.
- Termos em inglês que apareciam no português foram traduzidos: "Control Box"/"CB" → "barra de
  controle", "Control Panel"/"CP" → "painel", "Toggle 2×" → "Alternar 2×".
- Capturas de tela das lojas em português e inglês (`store/screenshots/pt-BR` e `en-US`).

### Corrigido
- O status do loop A→B mostrava as tags HTML como texto depois de marcar os pontos A e B
  (regressão da 0.6.1).

## [0.6.2] — 2026-09-26

### Alterado
- Repositório reorganizado por papel: código principal em `src/core/`, partes da extensão em
  `src/extension/`, manifests em `manifests/` (base comum + diferenças por navegador), ícones em
  `assets/icons/` e textos das lojas em `store/`.
- A versão agora fica só no `package.json`; o build grava nos manifests e no cabeçalho do userscript.
- O userscript do Tampermonkey passa a ser gerado pelo build em `dist/userscript/vcc.user.js`
  (novo endereço de instalação e atualização).
- Os zips das lojas levam a versão no nome (`releases/vcc-firefox-0.6.2.zip`).
- Manifests incluem o link do projeto (`homepage_url`).

### Adicionado
- `npm run check` também confere se o userscript publicado está em dia com o código.
- `npm run release`: build, checagens, zips e verificador da Mozilla em um comando.

## [0.6.1] — 2026-09-26

### Alterado
- Toda a interface é montada sem `innerHTML`: o HTML passa por uma função que escapa os valores e é
  inserido como elementos. Resultado: 0 erros e 0 alertas no verificador da Mozilla. A aparência
  não mudou.

## [0.6.0] — 2026-09-26

### Adicionado
- Menu no ícone da barra de ferramentas: mostra se o VCC tem acesso ao site, pede a permissão
  (só neste site ou em todos), explica como liberar depois se for recusada, abre o painel e liga ou
  desliga os controles de vídeo no site.

### Alterado
- Manifest do Firefox pronto para a loja da Mozilla: ID definitivo, declaração de que não coleta
  dados e versão mínima Firefox 140 (Android 142). O service worker, sem suporte no Firefox, foi
  removido.

### Corrigido
- Nomes de site e teclas de atalho são escapados antes de aparecer na interface.
- O botão de copiar da lista de dados salvos não usa mais código inline, que era bloqueado em sites
  com CSP estrita.

## [0.5.1] — 2026-09-26

### Corrigido
- O VCC não aparecia no YouTube: o site exige Trusted Types e bloqueava a criação da barra e do
  painel.

## [0.5.0] — 2026-07-12

### Adicionado
- Painel disponível em qualquer página pela tecla H; os controles de vídeo só funcionam nos sites
  ativados.

## [0.4.1] — 2026-07-12

### Adicionado
- Play/pause do vídeo principal (tecla 0) e escolha do vídeo principal.

## [0.4.0] — 2026-07-12

### Adicionado
- Controles de volume e mudo.

## [0.3.0] — 2026-05-11

### Adicionado
- Primeira versão publicada no repositório: userscript para Tampermonkey e pacotes de extensão para
  Chrome e Firefox gerados a partir do mesmo código, com velocidade, avanço/retrocesso, atalhos
  configuráveis, Picture-in-Picture, loop A→B, vários vídeos por página e ajustes visuais.
