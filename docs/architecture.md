# Arquitetura

## Stack e restrições técnicas

| Componente | Decisão |
|---|---|
| Framework | Astro, com geração estática |
| Conteúdo | Markdown e Astro Content Collections |
| Interface | HTML semântico e CSS próprio |
| JavaScript no navegador | Restrito à consultoria: Lenis e melhorias de navegação; demais páginas sem JavaScript executável |
| JavaScript/TypeScript no build | Permitido |
| JavaScript na infraestrutura | Permitido para redirecionamentos e funções justificadas |
| Dependências | Pequenas, justificadas e mantidas sob controle |
| Gerenciamento de pacotes | npm, com `package-lock.json` |
| Hospedagem | Cloudflare Pages |

Não instalar frameworks reativos, bibliotecas visuais, ferramentas de analytics, gerenciadores de conteúdo ou serviços externos por padrão.

O objetivo é entregar **zero JavaScript executável ao navegador nas demais páginas**, com uma exceção para a consultoria: suavização da rolagem por Lenis, gerenciamento do menu compacto e navegação por âncoras com ajuste de foco. O uso de JavaScript ou TypeScript durante o build, bem como nas Cloudflare Pages Functions, não viola essa restrição.

Funcionalidades que dependam de JavaScript no navegador devem ser substituídas por alternativas nativas de HTML/CSS quando possível. Novas exceções exigem decisão explícita e justificativa.

Não buscar artificialmente zero dependências: bibliotecas pequenas podem ser utilizadas quando resolvem uma necessidade concreta melhor do que uma implementação própria.

O Astro gera um diretório `dist/` composto por arquivos estáticos. Não utilizar SSR para páginas de conteúdo.

**Configuração atual:** [`astro.config.mjs`](../astro.config.mjs) define o domínio, `output: 'static'`, `trailingSlash: 'never'`, `build.format: 'file'` e desativa minificação de CSS em Vite. A integração própria `agentContent()` gera os recursos descritos em [ai-agent-readiness](ai-agent-readiness.md). O build entrega arquivos como `dist/pt.html` e `dist/pt/cv.html`; as URLs públicas utilizam caminhos sem extensão. TypeScript segue a configuração estrita do Astro em [`tsconfig.json`](../tsconfig.json).

O fluxo é: coleções e rotas Astro → HTML e recursos estáticos (incluindo RSS e sitemap) → conversão Markdown e llms.txt no fim do build → distribuição pelo Pages, com Functions apenas nas rotas definidas para tratamento HTTP.

## Estrutura de URLs e idiomas

Todas as páginas de conteúdo utilizam prefixos explícitos de idioma. Não haverá páginas canônicas em português ou inglês sem prefixo.

| Seção | Português | Inglês |
|---|---|---|
| Hub pessoal | `/pt` | `/en` |
| Currículo | `/pt/cv` | `/en/cv` |
| Consultoria | `/pt/consultorias` | `/en/consulting` |
| Blog | `/pt/blog` | `/en/blog` |
| Doações | `/pt/doacoes` | `/en/donations` |
| Identidade criptográfica | `/pt/keys` | `/en/keys` |

Os artigos utilizam:

- `/pt/blog/<slug>`
- `/en/blog/<slug>`

Os slugs devem ser descritivos, estáveis e apropriados ao idioma da publicação. Artigos não precisam ter tradução correspondente.

Não haverá seção `/dev`. Projetos técnicos, tutoriais e experimentos poderão ser apresentados no blog ou referenciados diretamente em seus repositórios.

### Internacionalização

Os idiomas suportados são `pt` e `en`. O inglês é o idioma de fallback quando o idioma preferencial não é suportado.

**Comportamento implementado:**

- `/` redireciona automaticamente para `/pt` ou `/en`.
- A preferência é identificada pelo cabeçalho HTTP `Accept-Language`.
- Se o idioma de maior prioridade for português (`pt`, `pt-BR`, `pt-PT` etc.), utilizar `/pt`.
- Se for inglês ou qualquer idioma não suportado, utilizar `/en`.
- Na ausência de preferência identificável, utilizar `/en`.
- URLs explicitamente prefixadas nunca devem redirecionar automaticamente para outro idioma.
- A troca manual está disponível nas páginas com equivalente; artigos sem tradução não devem exibir um link para uma versão inexistente. A navegação visível dos artigos é mantida no Markdown.

A negociação respeita os pesos `q` do cabeçalho HTTP, descarta valores inválidos ou iguais a zero e preserva a ordem original em empates. A primeira preferência válida decide o idioma: somente uma variante de português seleciona PT; qualquer outra seleciona EN, mesmo se português estiver em uma posição inferior. Não presumir que ele representa necessariamente o idioma real do sistema operacional, pois navegadores podem modificar suas preferências enviadas.

**Implementação:** [`functions/index.js`](../functions/index.js) e [`functions/[slug].js`](../functions/%5Bslug%5D.js), mantendo todas as páginas localizadas estáticas.

São utilizados redirecionamentos temporários (`302`) e `Cache-Control: no-store`. `Vary: Accept-Language` é aplicado somente aos redirecionamentos que negociam o idioma; as query strings são preservadas.

Os atalhos `/cv`, `/blog` e `/keys` negociam o idioma da mesma forma que a raiz. Os atalhos com nome específico de idioma possuem destinos fixos, independentemente de `Accept-Language`:

| Atalho | Destino |
|---|---|
| `/consultorias` | `/pt/consultorias` |
| `/consulting` | `/en/consulting` |
| `/doacoes` | `/pt/doacoes` |
| `/donations` | `/en/donations` |

Não criar conteúdo duplicado nesses caminhos. URLs desconhecidas devem continuar retornando `404`.

A configuração das rotas de execução e cache está em [deployment](deployment.md); a negociação de formato é descrita em [ai-agent-readiness](ai-agent-readiness.md).

## Estrutura e responsabilidades

Utilizar um único repositório `joaofogaca.com`, com conteúdo e apresentação separados.

A estrutura atual do repositório é:

```text
joaofogaca.com/
├── .github/
│   ├── dependabot.yml
│   └── workflows/
│       └── ci.yml
├── docs/
│   ├── architecture.md
│   ├── content.md
│   ├── development.md
│   ├── deployment.md
│   ├── seo.md
│   ├── accessibility.md
│   ├── performance.md
│   ├── security-privacy.md
│   └── ai-agent-readiness.md
├── functions/
│   ├── _middleware.js              # Negociação de conteúdo e metadados HTTP
│   ├── index.js
│   └── [slug].js
│
├── public/
│   ├── .well-known/
│   │   ├── nostr.json
│   │   └── openpgpkey/              # WKD
│   │       ├── hu/
│   │       │   └── s8y7oh5xrdpu9psba3i5ntk64ohouhga
│   │       └── policy
│   ├── fonts/
│   │   ├── InterVariable.woff2
│   │   ├── InterVariable-latin.woff2
│   │   └── OFL.txt
│   ├── images/
│   │   ├── og/
│   │   │   ├── default.jpg
│   │   │   ├── consulting-pt.jpg
│   │   │   └── consulting-en.jpg
│   │   ├── consulting-portrait.webp
│   │   ├── consulting-portrait-480.webp
│   │   ├── consulting-portrait-768.webp
│   │   ├── consulting-portrait-1024.webp
│   │   ├── qr-btc.webp
│   │   ├── qr-ln.webp
│   │   ├── qr-pix.webp
│   │   └── qr-xmr.webp
│   ├── keys/
│   │   └── public.asc               # Certificado público OpenPGP
│   ├── favicon.ico
│   ├── favicon.png
│   ├── apple-touch-icon.png
│   ├── consulting-favicon.ico
│   ├── consulting-favicon.png
│   ├── consulting-apple-touch-icon.png
│   ├── _headers
│   ├── _routes.json
│   └── robots.txt
│
├── scripts/
│   ├── agent-content.mjs           # Geração de Markdown e llms.txt
│   └── test-agent-content.mjs      # Testes de conteúdo e negociação HTTP
│
├── src/
│   ├── components/
│   │   └── ConsultingPage.astro
│   │
│   ├── content/
│   │   ├── pages/
│   │   │   ├── pt/
│   │   │   │   ├── hub.md
│   │   │   │   ├── cv.md
│   │   │   │   ├── blog.md
│   │   │   │   ├── doacoes.md
│   │   │   │   └── keys.md
│   │   │   └── en/
│   │   │       ├── hub.md
│   │   │       ├── cv.md
│   │   │       ├── blog.md
│   │   │       ├── donations.md
│   │   │       └── keys.md
│   │   └── blog/
│   │       ├── pt/
│   │       │   ├── de-onde-veio-o-nome-fajre.md
│   │       │   └── o-conhecimento-ja-nao-e-mais-escasso.md
│   │       └── en/
│   │           ├── knowledge-is-no-longer-scarce.md
│   │           └── where-did-the-name-fajre-come-from.md
│   │
│   ├── pages/
│   │   ├── 404.astro
│   │   ├── sitemap.xml.ts            # Sitemap gerado no build
│   │   ├── [lang].astro
│   │   ├── [lang]/
│   │   │   ├── cv.astro
│   │   │   ├── keys.astro
│   │   │   ├── rss.xml.ts            # Feed RSS por idioma
│   │   │   └── blog/
│   │   │       ├── index.astro
│   │   │       └── [slug].astro
│   │   ├── pt/
│   │   │   ├── consultorias.astro
│   │   │   └── doacoes.astro
│   │   └── en/
│   │       ├── consulting.astro
│   │       └── donations.astro
│   │
│   ├── layouts/
│   │   └── BaseLayout.astro
│   │
│   ├── lib/
│   │   ├── rss-content.ts           # HTML sanitizado para RSS
│   │   └── security-headers.js
│   │
│   ├── styles/
│   │   ├── base.css
│   │   └── consulting.css
│   │
│   └── content.config.ts
│
├── astro.config.mjs
├── lighthouserc.json
├── package.json
├── package-lock.json
├── tsconfig.json
├── .node-version
├── .gitignore
└── README.md
```

### Responsabilidades

- **`src/content/`:** conteúdo das páginas institucionais, índices manuais do blog e artigos em Markdown, com navegação de retorno e troca de idioma quando aplicável; a interface personalizada de consultoria é mantida no componente próprio.
- **`src/pages/`:** definição das rotas, seleção e renderização do conteúdo e associação com os layouts, incluindo as rotas que instanciam o componente de consultoria.
- **`src/components/`:** componentes Astro; `ConsultingPage.astro` reúne o conteúdo e a interface de consultoria.
- **`src/layouts/`:** estruturas HTML reutilizáveis, sem impor uma identidade visual única.
- **`src/styles/`:** estilos separados conforme a necessidade de cada seção.
- **`src/content.config.ts`:** definição e carregamento das coleções de conteúdo, com validação quando necessária.
- **`public/`:** recursos estáticos, certificados públicos, arquivos de verificação e configurações de publicação.
- **`functions/`:** redirecionamentos HTTP e negociação de conteúdo executados pela Cloudflare.
- **`src/lib/`:** sanitização de conteúdo para RSS e cabeçalhos de segurança compartilhados pelas Functions.
- **`scripts/`:** geração de representações alternativas durante o build e testes.
- **`.github/`:** workflow de integração contínua e atualizações de dependências; `lighthouserc.json` configura a auditoria diagnóstica.
- **`docs/`:** documentação do repositório; não participa das coleções nem é copiada ao diretório de publicação.

As rotas dinâmicas do Astro utilizam `getStaticPaths()` para gerar as páginas durante o build.

A internacionalização poderá compartilhar componentes quando isso reduzir duplicação, mas não deverá exigir que todas as páginas utilizem o mesmo layout.

## Recursos de protocolo

Arquivos de descoberta que independem de idioma não recebem prefixo: `/.well-known/nostr.json`, `/.well-known/openpgpkey/...`, `/keys/public.asc`, `/robots.txt`, `/sitemap.xml` e `/llms.txt`. O RSS é uma exceção intencional: existe um feed por idioma. Consulte [security-privacy](security-privacy.md), [seo](seo.md), [content](content.md) e [ai-agent-readiness](ai-agent-readiness.md) para detalhes.
