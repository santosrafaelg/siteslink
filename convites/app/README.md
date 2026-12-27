# Convites interativos

Protótipo de convites reutilizáveis, separado dos sites estáticos do repositório. Inclui o tema original **Jardim Encantado** e um convite com dados fictícios.

## Executar

Com Node.js instalado:

```bash
cd convites/app
npm install
npm run dev
```

Abra o endereço informado pelo Vite. Para testar no celular, conecte-o à mesma rede e acesse o endereço de rede exibido pelo comando.

Para conferir a versão de produção: `npm run build` e depois `npm run preview`. O resultado fica em `dist/`.
Para testar a montagem de publicação em uma pasta temporária, execute `npm test`.

O `netlify.toml` da raiz executa o build e `scripts/preparar-publicacao.mjs`, que monta `.netlify/site/` com os sites existentes e o convite compilado em `/convites/`. Os demais projetos em `convites/` são preservados; se um arquivo deles conflitar com o build, a montagem é interrompida. O script não altera os fontes, mas recria `.netlify/site/`. Ele exclui a pasta da aplicação, diretórios ocultos, `node_modules`, links simbólicos, arquivos compactados ou de credenciais e o CSV local de presentes de Thaina e Guilherme. Para simular a montagem localmente, execute `node convites/app/scripts/preparar-publicacao.mjs` na raiz após o build. Nenhuma publicação é feita pelo script.

## Configurar um convite

Adicione um objeto em `src/data/invitations.ts`, seguindo o tipo `Invitation` em `src/types.ts`. Cada convite precisa de um `slug` exclusivo e de um tema registrado. Após um novo build, acesse `?convite=seu-slug`; sem parâmetro, o exemplo `julia` é carregado. Um slug desconhecido mostra uma mensagem de erro.

- Marque `isDemo` como `false` ao substituir os dados fictícios.
- Para confirmar presença, informe `rsvp.whatsapp` com DDI e DDD, somente dígitos. O formulário abre uma mensagem preenchida no WhatsApp; **não registra presenças em banco de dados**.
- `venue.mapsUrl` é opcional; informe a URL do endereço real.
- `gifts.pixKey` é opcional; a cópia da chave requer um contexto seguro, como HTTPS.
- No Jardim Encantado, `portrait.src` e `portrait.alt` configuram a imagem do convite e sua descrição. Arquivos em `public/` podem ser referenciados com caminho relativo, como `./princesa-jardim.jpg`.
- O tema Celebração recebe mensagem, data, itens e pelo menos duas fotos por convite; o convite do Lukinhas está disponível em `?convite=lukinhas`.
- O exemplo não contém contato nem chave Pix reais. Os dados dos arquivos fazem parte do site público: não inclua informações que devam ser privadas.

## Adicionar um tema

Cada tema controla sua composição, seus estilos e seus dados específicos:

1. Crie uma pasta em `src/themes/` com o componente e seus estilos. Defina também um tipo de convite que inclua `InvitationBase` e um campo `theme` com um identificador literal exclusivo. Acrescente apenas os campos necessários ao tema; os tipos de data, local, traje, presentes e confirmação em `src/types.ts` são opcionais para reutilização.
2. Adicione esse tipo à união `Invitation` em `src/types.ts`, registre o componente com `lazy` em `src/themes/index.ts` e adicione o caso correspondente em `InvitationTheme`, em `src/main.tsx`. O TypeScript verifica se todos os temas da união têm um caso e se cada componente recebe os dados corretos.
3. Crie um registro em `src/data/invitations.ts` e teste-o por `?convite=seu-slug`. O CSS importado pelo componente do tema é carregado com ele. Evite seletores globais e coloque imagens próprias em `public/` ou na pasta do tema.

`src/components/` contém peças independentes de tema: `Dialog` cuida do diálogo nativo; `RsvpForm` e `PixKey` implementam as interações de WhatsApp e cópia, recebendo classes para que o tema defina a aparência. O `Modal` com ornamentos pertence ao Jardim Encantado. A ilustração `public/jardim.svg` é original do protótipo.

O tema também usa `public/princesa-jardim.jpg`, ilustração gerada por IA e publicada por **jcoope12** no [Pixabay](https://pixabay.com/illustrations/ai-generated-princess-beautiful-8976156/), sob a [Pixabay Content License](https://pixabay.com/service/license-summary/). É uma princesa de fantasia, não a personagem oficial da Disney. A licença permite uso e adaptação gratuitos, mas restringe a redistribuição da imagem isolada; confira a licença e eventuais direitos de terceiros antes de reutilizar a arte em outros produtos.

Os dados ainda são mantidos em código e cada alteração exige novo build. Não há painel, banco de dados, autenticação ou URLs por caminho nesta versão; a seleção é feita por parâmetro de consulta.
