# Álbum Thaina & Guilherme

## Fotos

`photos.json` contém as fotos encontradas na pasta do Drive no momento da
importação. A lista não é sincronizada automaticamente: para adicionar
outras fotos, inclua seu ID e nome em `photos`, por exemplo:

```json
{ "id": "ID_DA_FOTO", "name": "Nome da foto" }
```

O ID aparece no link de compartilhamento individual do arquivo no Drive, entre
`/d/` e `/view`. O arquivo precisa estar acessível ao visitante.

O botão de download aponta diretamente para o arquivo original no Google
Drive. A disponibilidade depende das permissões e do serviço do Google; fotos
em HEIC são baixadas no formato original.

## Ocultar fotos manualmente

Em `photos.json`, adicione os IDs a `hiddenIds`:

```json
"hiddenIds": ["ID_DA_FOTO_1", "ID_DA_FOTO_2"]
```

## Ocultar fotos usando CSV externo

Publique um CSV com uma única coluna `id`, contendo um ID por linha:

```csv
id
ID_DA_FOTO_1
ID_DA_FOTO_2
```

Coloque a URL direta do CSV em `hiddenCsvUrl` no `photos.json`. O servidor do CSV
deve permitir acesso público e requisições CORS a partir do site. A lista é lida
a cada abertura da página e somada a `hiddenIds`. Se o CSV estiver inacessível
ou inválido, a galeria não será exibida.

## Privacidade

Ocultar fotos só as remove da galeria; **não restringe o acesso aos arquivos no
Drive**. O `photos.json` e os IDs nele contidos são públicos. Para manter fotos
realmente privadas, peça ao proprietário do Drive para restringir o acesso aos
arquivos exclusivos e não adicione seus IDs ao manifesto público.
