# Convites interativos

Cada convite tem uma pasta própria para manter o conteúdo e a identidade visual independentes dos demais:

```text
convites/
├── README.md
├── app/                        # Aplicação reutilizável de convites
└── thaina-guilherme/
    ├── album/
    ├── convite/
    │   ├── index.html
    │   ├── styles.css
    │   └── script.js
    └── materiais/
```

Para desenvolver a aplicação reutilizável e seus temas, consulte [app/README.md](./app/README.md).

Para criar outro, adicione uma pasta com esses três arquivos e uma regra em `_redirects` que associe o subdomínio à pasta. Depois, configure o subdomínio no DNS e no Netlify. O convite atual está disponível localmente em `/convites/thaina-guilherme/convite/` e o álbum em `/convites/thaina-guilherme/album/`.

No Netlify, os caminhos anteriores do convite e do álbum continuam funcionando por meio de rewrites ou redirecionamentos.

O CSV local de presentes de Thaina e Guilherme é ignorado pelo Git e pela montagem de publicação. Servidores locais que exponham a raiz do repositório ainda podem torná-lo acessível na rede local.
