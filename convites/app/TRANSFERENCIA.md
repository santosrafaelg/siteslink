# Transferência para a máquina pessoal

Estas instruções usam a estrutura atual `convites/app/`. Pacotes criados anteriormente podem ter uma estrutura diferente; compare seu conteúdo antes de copiar.

1. Extraia o pacote em uma pasta temporária na máquina pessoal.
2. Copie a aplicação para `convites/app/` no repositório SitesLink. Se a pasta já existir, compare o conteúdo antes de substituir arquivos.
3. Confira a configuração do `netlify.toml` da raiz e ajuste-a apenas se for adequada ao deploy existente. O comando monta os sites presentes no repositório em `.netlify/site/`.
4. Entre em `convites/app/`, execute `npm ci` e `npm run build`. Para testar localmente, use `npm run dev` ou `npm run preview`.
5. Depois do build, na raiz do repositório, execute `node convites/app/scripts/preparar-publicacao.mjs` para conferir a montagem. O script recria `.netlify/site/`, mas não publica nada. Verifique os sites e os redirects antes de qualquer publicação.

Os dados de Júlia são ilustrativos. Configure os dados reais em `src/data/invitations.ts`. A arte da princesa é de terceiro; consulte a fonte e a licença no README antes de reutilizá-la.
