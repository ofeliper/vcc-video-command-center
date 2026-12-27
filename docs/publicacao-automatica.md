# Publicação automática nas lojas

A Action [`.github/workflows/publish.yml`](../.github/workflows/publish.yml) envia uma nova versão do
VCC à loja da Mozilla e à Chrome Web Store sem passar pelos painéis. As lojas continuam revisando
cada versão normalmente: a automação só faz o envio.

## O que ela faz

1. Gera os pacotes, roda as checagens (`npm run release`, com o verificador da Mozilla) e confere se o
   `dist/userscript/vcc.user.js` commitado está em dia.
2. Com tag, cria a **Release no GitHub** com os dois zips e a seção da versão do CHANGELOG.
3. **Firefox:** envia o pacote como nova versão listada, com as notas da versão e as notas ao revisor
   de `store/release-notes/<versão>.json`.
4. **Chrome:** envia o pacote e o manda para revisão. Depois de aprovado, ele é publicado.

Sem as chaves de uma loja, aquela loja é pulada com um aviso e o resto continua.

## Configuração (uma vez só)

As chaves ficam guardadas como **segredos do repositório** no GitHub: ninguém mais vê o valor depois
de salvo, nem quem roda a Action. Não cole essas chaves em conversas, e-mails ou arquivos do
repositório.

No GitHub: **Settings → Secrets and variables → Actions**. Use a aba **Secrets** para os segredos e a
aba **Variables** para os IDs, que não são secretos.

| Nome | Tipo | De onde vem |
|---|---|---|
| `AMO_JWT_ISSUER` | Secret | Mozilla, passo 1 |
| `AMO_JWT_SECRET` | Secret | Mozilla, passo 1 |
| `CHROME_CLIENT_ID` | Secret | Google, passo 4 |
| `CHROME_CLIENT_SECRET` | Secret | Google, passo 4 |
| `CHROME_REFRESH_TOKEN` | Secret | Google, passo 5 |
| `CHROME_EXTENSION_ID` | Variable | Google, passo 6 |
| `CHROME_PUBLISHER_ID` | Variable | Google, passo 6 |

### Mozilla (cerca de 2 minutos)

1. Entre em https://addons.mozilla.org/developers/ com a conta dona do VCC e abra
   **Ferramentas → Gerenciar chaves de API** (*Tools → Manage API Keys*).
2. Aceite os termos, se pedido, e clique em **Gerar novas credenciais**.
3. Copie o **emissor JWT** (algo como `user:12345678:123`) para o segredo `AMO_JWT_ISSUER` e o
   **segredo JWT** para `AMO_JWT_SECRET`. O segredo só aparece uma vez; se perder, gere outro.

### Google / Chrome Web Store (cerca de 15 minutos)

Use a mesma conta Google que publica o VCC na Chrome Web Store.

1. **Projeto:** em https://console.cloud.google.com/ crie um projeto (por exemplo, "VCC publicação").
2. **API:** em **APIs e serviços → Biblioteca**, procure **Chrome Web Store API** e clique em
   **Ativar**.
3. **Tela de consentimento OAuth** (*Google Auth Platform*):
   - tipo de usuário **Externo**; nome do app "VCC publicação"; seu e-mail como suporte e contato;
   - em **Público-alvo** (*Audience*), clique em **Publicar app** para o status ficar **Em produção**.
     Isso é importante: em **Teste**, o token expira em 7 dias e a publicação para de funcionar sem
     avisar.
4. **Cliente OAuth:** em **Credenciais → Criar credenciais → ID do cliente OAuth**, escolha o tipo
   **App para computador** (*Desktop app*). Copie o **ID do cliente** para `CHROME_CLIENT_ID` e a
   **chave secreta** para `CHROME_CLIENT_SECRET`.
5. **Refresh token:** no seu computador, com o Node instalado, rode:
   ```bash
   npx chrome-webstore-upload-keys
   ```
   Informe o ID e a chave secreta do passo 4. O navegador abre para você autorizar; como o app é seu e
   não foi verificado pelo Google, aparece um aviso: clique em **Avançado → Acessar VCC publicação**.
   No fim, a ferramenta mostra o **refresh token** (começa com `1//`). Copie para
   `CHROME_REFRESH_TOKEN`.
6. **IDs:** no painel da Chrome Web Store,
   - o **ID do publisher** é o código no endereço do painel
     (`chrome.google.com/webstore/devconsole/<ID>`) e também aparece em **Configurações**: guarde
     na variável `CHROME_PUBLISHER_ID`;
   - o **ID do item** (32 letras) aparece na página do VCC no painel e no endereço da loja: guarde
     na variável `CHROME_EXTENSION_ID`.

## Publicar uma versão

1. Atualize a versão, o CHANGELOG e gere tudo, como sempre:
   ```bash
   npm version patch --no-git-tag-version
   npm run release
   ```
2. Escreva as notas da loja da Mozilla em `store/release-notes/<versão>.json` (copie o arquivo da
   versão anterior). `en-US` é obrigatório; `pt-BR` e `reviewer_notes` são opcionais.
3. Faça commit e push. Depois crie e envie a tag:
   ```bash
   git tag v0.11.2
   git push origin v0.11.2
   ```
4. Acompanhe na aba **Actions** do GitHub. Em alguns minutos a versão aparece em revisão nas duas
   lojas, e a Release com os zips aparece no GitHub.

Sem terminal, dá para criar a tag pelo site: **Releases → Draft a new release**, em *Choose a tag*
digite `v<versão>` e escolha **Create new tag**, alvo `main`, e clique em **Publish release**. A
Action roda do mesmo jeito e anexa os zips à Release criada.

Também dá para disparar sem tag, em **Actions → Publicar nas lojas → Run workflow**, escolhendo as
lojas. Nesse caso não é criada a Release no GitHub.

## O que continua manual

- Descrição, capturas de tela e outros textos da página de cada loja: ficam em [`store/`](../store/) e
  são editados nos painéis.
- Respostas a revisores, quando pedirem algo.

## Problemas comuns

- **Versão já existe** (Mozilla): cada envio precisa de um número de versão maior que o anterior.
- **Item com revisão pendente** (Chrome): a Chrome Web Store não aceita um pacote novo enquanto outro
  está em revisão. Espere a aprovação ou cancele a revisão no painel e rode a Action de novo.
- **Token inválido ou expirado** (Chrome): confira se a tela de consentimento está **Em produção** e
  gere um refresh token novo (passo 5).
- **A tag não corresponde à versão**: a tag `vX.Y.Z` precisa bater com a versão do `package.json`.
