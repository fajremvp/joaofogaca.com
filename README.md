# joaofogaca.com

My personal website.

## 1. Visão do projeto

Construir uma presença digital pessoal, minimalista, acessível e duradoura, que reúna minha identidade, trajetória profissional, serviços, publicações e informações de contato.

O site deve representar meus interesses em negócios, estratégia, consultoria, empreendedorismo e tecnologia, sem depender de uma identidade visual exclusivamente técnica. Deve ser compreensível tanto para desenvolvedores quanto para recrutadores, profissionais de outras áreas e potenciais clientes.

**Princípios:**

- Simplicidade de apresentação, implementação e manutenção.
- Conteúdo prioritariamente em Markdown.
- HTML semântico, CSS próprio e geração estática.
- Português e inglês com a mesma importância.
- Liberdade visual entre as seções.
- Excelente desempenho, acessibilidade, privacidade e SEO.
- Independência entre conteúdo, apresentação e infraestrutura de hospedagem.
- Evolução gradual, evitando abstrações e dependências sem necessidade.

## 2. Stack e restrições técnicas

| Componente | Decisão |
|---|---|
| Framework | Astro, com geração estática |
| Conteúdo | Markdown e Astro Content Collections |
| Interface | HTML semântico e CSS próprio |
| JavaScript no navegador | Restrito à suavização da rolagem nas páginas de consultoria (Lenis); demais páginas sem JavaScript |
| JavaScript/TypeScript no build | Permitido |
| JavaScript na infraestrutura | Permitido para redirecionamentos e funções justificadas |
| Dependências | Pequenas, justificadas e mantidas sob controle |
| Gerenciamento de pacotes | npm, com `package-lock.json` |
| Hospedagem | Cloudflare Pages |

Não instalar frameworks reativos, bibliotecas visuais, ferramentas de analytics, gerenciadores de conteúdo ou serviços externos por padrão.

O objetivo é entregar **zero JavaScript executável ao navegador nas demais páginas**, com uma exceção restrita à suavização da rolagem nas páginas de consultoria. O uso de JavaScript ou TypeScript durante o build, bem como nas Cloudflare Pages Functions, não viola essa restrição.

Funcionalidades que dependam de JavaScript no navegador devem ser substituídas por alternativas nativas de HTML/CSS quando possível. Novas exceções exigem decisão explícita e justificativa.

Não buscar artificialmente zero dependências: bibliotecas pequenas podem ser utilizadas quando resolvem uma necessidade concreta melhor do que uma implementação própria.

O Astro deverá gerar um diretório `dist/` composto por arquivos estáticos. Não utilizar SSR para páginas de conteúdo.

## 3. Estrutura de URLs e idiomas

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

### 3.1. Internacionalização

Os idiomas suportados são `pt` e `en`. O inglês é o idioma de fallback quando o idioma preferencial não é suportado.

**Comportamento esperado:**

- `/` redireciona automaticamente para `/pt` ou `/en`.
- A preferência é identificada pelo cabeçalho HTTP `Accept-Language`.
- Se o idioma de maior prioridade for português (`pt`, `pt-BR`, `pt-PT` etc.), utilizar `/pt`.
- Se for inglês ou qualquer idioma não suportado, utilizar `/en`.
- Na ausência de preferência identificável, utilizar `/en`.
- URLs explicitamente prefixadas nunca devem redirecionar automaticamente para outro idioma.
- A troca manual entre português e inglês deve estar sempre disponível.

A negociação deverá respeitar a ordem de preferência e os pesos `q` do cabeçalho HTTP. Não presumir que ele representa necessariamente o idioma real do sistema operacional, pois navegadores podem modificar suas preferências enviadas.

**Implementação recomendada:** Cloudflare Pages Functions para os redirecionamentos, mantendo todas as páginas localizadas estáticas.

Utilizar redirecionamentos temporários (`302`) e `Cache-Control: no-store`. Aplicar `Vary: Accept-Language` somente aos redirecionamentos que negociam o idioma, verificando também as regras de cache configuradas na Cloudflare.

Os atalhos `/cv`, `/blog` e `/keys` negociam o idioma da mesma forma que a raiz. Os atalhos com nome específico de idioma possuem destinos fixos, independentemente de `Accept-Language`:

| Atalho | Destino |
|---|---|
| `/consultorias` | `/pt/consultorias` |
| `/consulting` | `/en/consulting` |
| `/doacoes` | `/pt/doacoes` |
| `/donations` | `/en/donations` |

Não criar conteúdo duplicado nesses caminhos. URLs desconhecidas devem continuar retornando `404`.

Restringir a execução das Pages Functions às rotas necessárias com `public/_routes.json`, evitando processamento desnecessário de páginas e recursos estáticos.

A raiz `/` é tratada por uma Cloudflare Pages Function, que negocia o idioma conforme `Accept-Language`, utilizando inglês como fallback.

### 3.2. SEO internacional

- Utilizar `lang="pt-BR"` e `lang="en"` no elemento HTML.
- Definir títulos e URLs canônicas por página, acrescentando descrições quando pertinentes.
- Publicar relações `hreflang` entre versões equivalentes.
- Utilizar `/` como possível referência `x-default` para os hubs.
- Incluir páginas localizadas no sitemap.
- Não redirecionar visitantes que escolheram manualmente um idioma.
- Não criar versões inexistentes de artigos apenas para completar relações `hreflang`.

## 4. Seções e identidade visual

### 4.1. Hub pessoal

O hub será extremamente minimalista, semelhante em simplicidade a uma página HTML com CSS básico ou a um Linktree pessoal.

**Conteúdo:**

- Nome e identificação pessoal.
- Links para as principais seções e alternância de idioma.
- Contatos e perfis externos relevantes.

**Direção visual:**

- Coluna única, largura limitada e muito espaço em branco.
- Fundo branco e texto preto, independentemente da preferência normal de tema do sistema.
- Tipografia padrão do navegador, sem fontes externas ou família tipográfica imposta.
- Links simples, sublinhados e facilmente identificáveis.
- Sem painéis complexos, animações de entrada, efeitos decorativos ou aparência de aplicativo.
- Responsividade natural, com CSS mínimo.

**E-mails no Hub:**

- Português: `eu@joaofogaca.com`.
- Inglês: `me@joaofogaca.com`.

Os dois endereços pertencem à mesma infraestrutura de e-mail e não representam identidades separadas.

### 4.2. Currículo

Currículo público, geral e bilíngue, disponível em `/pt/cv` e `/en/cv`, com conteúdo mantido em Markdown.

A página apresenta identificação e contatos profissionais, experiências, formação acadêmica, projetos relevantes, habilidades e idiomas.

Priorizar clareza, verificabilidade e leitura rápida. O currículo deve atender recrutadores e potenciais parceiros sem se transformar em um inventário extenso de ferramentas.

A versão pública não exige um resumo profissional específico. Currículos em PDF poderão ser preparados e adaptados para oportunidades concretas, com seleção de experiências, competências e uma apresentação direcionada quando pertinente.

Certificações, publicações científicas e contribuições relevantes a projetos open source poderão ser incluídas conforme existirem resultados verificáveis, preferencialmente acompanhados de referências públicas.

A apresentação deve permanecer documental, acessível e consistente entre os idiomas, sem exigir que as duas versões sejam traduções literais.

Não incluir experiências, títulos, níveis de proficiência ou resultados que não possam ser demonstrados.

### 4.3. Consultoria

Página dedicada à apresentação de serviços e à captação de potenciais clientes.

Pode utilizar identidade visual própria, mais moderna e comercial que o restante do site, sem exigir outro domínio, repositório ou aplicação.

As animações são implementadas em CSS; o Lenis suaviza a rolagem por roda do mouse em telas grandes com ponteiro preciso, pois CSS não controla diretamente essa entrada. A biblioteca é empacotada no build e servida localmente, sem CDN externa. A rolagem permanece nativa no celular, com redução de movimento solicitada ou sem JavaScript.

**Objetivos:**

- Explicar de forma clara os problemas que posso ajudar a resolver.
- Apresentar serviços e escopo de atuação.
- Comunicar experiência e qualificações verificáveis.
- Oferecer um meio direto de contato.
- Proporcionar boa experiência de navegação em dispositivos móveis.

**E-mails profissionais:**

- Português: `contato@joaofogaca.com`.
- Inglês: `contact@joaofogaca.com`.

Evitar linguagem comercial genérica, promessas sem evidências, depoimentos fictícios e apresentação como empresa consolidada antes de existir uma estrutura correspondente.

O conteúdo será desenvolvido progressivamente conforme os serviços forem definidos.

### 4.4. Blog

O blog possui apresentação textual extremamente simples, inspirada na densidade informacional do Hacker News, mas com identidade visual própria.

A prioridade será o conteúdo, não a interface.

**Listagem de artigos:**

- Links de títulos em formato compacto.
- Índices mantidos manualmente em Markdown.
- Publicações organizadas conforme a ordem definida nos índices.
- Navegação simples e responsiva.
- Sem cartões, imagens de capa obrigatórias, animações ou elementos decorativos desnecessários.

**Páginas dos artigos:**

- Tipografia confortável para leitura prolongada.
- Título extraído do primeiro `H1`.
- URLs derivadas dos nomes dos arquivos.
- Links, listas, tabelas, blocos de código e imagens somente quando necessários.
- Sem comentários, votos, contas de usuário ou funcionalidades sociais.

**Conteúdo:**

Tecnologia, Linux, infraestrutura, segurança, privacidade, Homelab, IA, negócios, economia, estratégia, empreendedorismo, experiências e reflexões pessoais.

Os artigos exigem apenas a descrição para SEO e a data de publicação no frontmatter. O título continua sendo extraído do primeiro H1; categorias e outros metadados editoriais não são obrigatórios.

Traduções são opcionais e, quando existentes, são associadas explicitamente às respectivas URLs.

Feed RSS 2.0 por idioma em `/pt/rss.xml` e `/en/rss.xml`, além do sitemap. Os feeds são gerados automaticamente no build, com título, data, URL e conteúdo integral de cada artigo, permitindo a leitura diretamente em leitores RSS. Categorias e paginação só deverão ser implementadas quando o volume de conteúdo justificar.

### 4.5. Doações

Páginas estáticas em português e inglês destinadas a contribuições voluntárias, com endereços e QR codes para:

- Bitcoin.
- Lightning.
- Monero.
- Pix.

Os endereços e as chaves de recebimento devem estar disponíveis em texto selecionável, acompanhados de QR codes. Não adicionar JavaScript apenas para oferecer botões de cópia automática.

Os endereços públicos de doação não serão utilizados como instruções de cobrança por serviços. Pagamentos comerciais serão tratados individualmente, podendo utilizar endereços específicos por transação em criptomoedas.

Nunca incluir chaves privadas, seeds, credenciais financeiras ou outros dados sensíveis no repositório.

### 4.6. Identidade criptográfica

As páginas `/pt/keys` e `/en/keys` deverão disponibilizar:

- Certificado público OpenPGP completo, para consulta e download.
- Fingerprint da chave primária.
- Orientações para confirmar a identidade por referências independentes.
- Informações sobre a descoberta automática do certificado público via WKD.

Um único certificado público OpenPGP será compartilhado entre as duas páginas, contendo a chave primária de certificação, as subchaves públicas de assinatura e criptografia e seus vínculos criptográficos. O fingerprint primário será a referência principal de identificação, e os fingerprints das subchaves também serão apresentados.

**Princípio de autenticidade:**

> A publicação de uma chave neste domínio não comprova, por si só, sua autenticidade. A confiança deve resultar da verificação do fingerprint por um canal independente e confiável.

Publicar somente material público. Nunca incluir chaves privadas ou backups de chaves no projeto.

O WKD utiliza o [método direto](https://datatracker.ietf.org/doc/html/draft-koch-openpgp-webkey-service), com arquivos estáticos em `public/.well-known/openpgpkey/`. Apenas `me@joaofogaca.com` corresponde a um UID do certificado; os demais aliases não são publicados no diretório. O arquivo `policy` é vazio, pois não há serviço automatizado de atualização de chaves.

Ao atualizar `public/keys/public.asc`, regenerar também sua representação binária no WKD (mantendo o mesmo UID):

```sh
gpg --dearmor < public/keys/public.asc > public/.well-known/openpgpkey/hu/s8y7oh5xrdpu9psba3i5ntk64ohouhga
```

Após o deploy, verificar que `openpgpkey.joaofogaca.com` não resolve para um endereço IP (condição para o método direto) e testar a descoberta em um chaveiro temporário:

```sh
wkd_home=$(mktemp -d)
gpg --homedir "$wkd_home" --auto-key-locate clear,wkd --locate-external-keys me@joaofogaca.com
rm -rf "$wkd_home"
```

Comparar o fingerprint retornado com o da chave primária documentado nas páginas de identidade criptográfica.

A publicação da chave OpenPGP não deve ser apresentada como integração nativa de criptografia com o provedor de e-mail.

**Assinaturas digitais:**

- Não assinar individualmente os artigos por padrão.
- Para documentos específicos, disponibilizar o arquivo e sua assinatura destacada correspondente, como `documento.pdf.asc`.
- Preferir links para os artefatos publicados em locais apropriados, sem transformar o site em um repositório de documentos.

## 5. Arquitetura do projeto

Utilizar um único repositório `joaofogaca.com`, com conteúdo e apresentação separados.

A estrutura atual do repositório é:

```text
joaofogaca.com/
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
│   │   ├── ComingSoon.astro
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
│   │       │   └── de-onde-veio-o-nome-fajre.md
│   │       └── en/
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
├── package.json
├── package-lock.json
├── tsconfig.json
├── .node-version
├── .gitignore
└── README.md
```

### 5.1. Responsabilidades

- **`src/content/`:** conteúdo das páginas institucionais, índices manuais do blog e artigos em Markdown, incluindo links de retorno ao início e troca de idioma, exceto na interface personalizada de consultoria.
- **`src/pages/`:** definição das rotas, seleção e renderização do conteúdo e associação com os layouts, além da implementação das páginas personalizadas de consultoria.
- **`src/layouts/`:** estruturas HTML reutilizáveis, sem impor uma identidade visual única.
- **`src/styles/`:** estilos separados conforme a necessidade de cada seção.
- **`src/content.config.ts`:** definição e carregamento das coleções de conteúdo, com validação quando necessária.
- **`public/`:** recursos estáticos, certificados públicos, arquivos de verificação e configurações de publicação.
- **`functions/`:** redirecionamentos HTTP e negociação de conteúdo executados pela Cloudflare.
- **`scripts/`:** geração de representações alternativas durante o build.

As rotas dinâmicas do Astro deverão utilizar `getStaticPaths()` para gerar as páginas durante o build.

A internacionalização poderá compartilhar componentes quando isso reduzir duplicação, mas não deverá exigir que todas as páginas utilizem o mesmo layout.

### 5.2. Conteúdo Markdown

Utilizar Astro Content Collections com o carregador `glob()` para organizar os artigos e as páginas institucionais, exceto a interface personalizada de consultoria.

As páginas institucionais e os índices do blog serão mantidos em Markdown, sem frontmatter ou schema obrigatórios. O conteúdo incluirá os links de navegação, retorno ao início e troca manual de idioma. Os metadados HTML permanecerão sob responsabilidade das rotas e layouts Astro.

Os artigos utilizam schema para validar `description`, `date` (formato `YYYY-MM-DD`, entre aspas no YAML) e o campo opcional `translationKey`. Seus títulos são extraídos dos cabeçalhos `H1`, enquanto os slugs são derivados dos nomes dos arquivos. A coleção `blog` utiliza `glob()` e as rotas são geradas estaticamente por `getStaticPaths()`. As traduções existentes são associadas manualmente em `src/pages/[lang]/blog/[slug].astro`, sem exigir uma versão correspondente para cada artigo.

Evitar armazenar apresentações, experiências, artigos ou textos extensos em objetos TypeScript ou JSON.

Não utilizar MDX inicialmente. Componentes específicos poderão ser incorporados posteriormente, se Markdown convencional se mostrar insuficiente.

Arquivos de configuração devem permanecer pequenos. Não criar sistemas próprios de gerenciamento de conteúdo, bibliotecas internas ou abstrações para funcionalidades ainda inexistentes.

### 5.3. Recursos estáticos e protocolos

Arquivos exigidos por protocolos externos não devem receber prefixo de idioma.

Exemplos:

- `/.well-known/nostr.json`
- `/.well-known/openpgpkey/...`
- `/keys/public.asc`
- `/robots.txt`

A identificação Nostr NIP-05 utiliza `public/.well-known/nostr.json`, com os identificadores `fajre` e `_` associados à mesma chave pública. O arquivo `public/_headers` configura CORS para permitir a consulta por clientes externos.

O certificado público OpenPGP deverá ser verificado antes da publicação e atualizado quando houver alterações relevantes nas chaves, subchaves, expiração ou revogação. A representação binária no WKD deve ser atualizada junto ao certificado público e validada após cada deploy que alterá-lo.

## 6. Publicação e migração

### 6.1. Git e GitHub

O projeto utilizará um único repositório no GitHub e um espelho no Codeberg, com branch principal `main`.

O projeto utiliza Conventional Commits:

- `feat`: nova funcionalidade.
- `fix`: correção de comportamento.
- `docs`: documentação ou conteúdo editorial.
- `refactor`: reorganização interna sem alteração funcional.
- `style`: mudanças de apresentação que não alteram o comportamento.
- `perf`: otimização de desempenho.
- `test`: testes.
- `ci`: automação e integração contínua.
- `chore`: manutenção geral e dependências.

Escopos opcionais incluem `hub`, `cv`, `consulting`, `blog`, `donations`, `keys`, `i18n`, `seo` e `deploy`.

Exemplos:

- `docs(cv): update experience` — atualizar experiência.
- `feat(i18n): add locale routing` — adicionar roteamento por idioma.
- `fix(seo): correct canonical URLs` — corrigir URLs canônicas.
- `chore(deps): update Astro` — atualizar Astro.

Utilizar branches de trabalho quando apropriado, preservando a estabilidade da branch de produção.

### 6.2. Cloudflare Pages

Manter deploy automatizado via integração Git.

**Configuração de produção:**

| Campo | Valor |
|---|---|
| Branch de produção | `main` |
| Comando de build | `npm run build` |
| Diretório de saída | `dist` |
| Renderização | Estática |
| Redirecionamento de idioma | Pages Functions |

Fixar explicitamente uma versão Node.js LTS compatível com o Astro, preferencialmente por `.node-version`, verificando sua utilização no ambiente de build da Cloudflare.

Utilizar `npm ci` para instalações reproduzíveis quando houver `package-lock.json`.

As Pages Functions atuam nas rotas de páginas e de erro para negociar HTML e Markdown, além dos redirecionamentos. Imagens, fontes, arquivos de identidade, feeds e demais recursos conhecidos são servidos diretamente. As requisições que executam Functions consomem a cota do plano Cloudflare Workers.

### 6.3. Publicação em produção

A versão inicial de `joaofogaca.com` foi publicada em 21/11/2026, substituindo o portfólio baseado no Shellfolio.

O site é hospedado no Cloudflare Pages, com domínio `https://joaofogaca.com` e publicação automática a partir da branch `main`.

A implantação inicial incluiu:

- Hubs localizados em português e inglês.
- Currículo, páginas de doações e identidade criptográfica.
- Rotas de blog e consultoria com conteúdo provisório.
- Navegação e alternância manual de idioma.
- Redirecionamentos por idioma no Cloudflare Pages.
- Publicação do certificado público OpenPGP e da identificação Nostr NIP-05.

O Astro gera páginas estáticas, enquanto as Pages Functions executam os redirecionamentos e a negociação de conteúdo; os recursos estáticos são excluídos da execução por `public/_routes.json`.

As próximas etapas concentram-se na página de consultoria, na expansão das publicações e nas melhorias de conteúdo, acessibilidade, SEO e manutenção operacional.

## 7. Qualidade

### 7.1. Performance

Priorizar entrega estática, CSS enxuto, tipografia eficiente, imagens otimizadas, JavaScript restrito à exceção prevista para consultoria e mínimo de recursos externos.

**Metas de Core Web Vitals:**

- LCP ≤ 2,5 s.
- INP ≤ 200 ms.
- CLS ≤ 0,1.

Buscar pontuação máxima nas quatro categorias do Lighthouse: Performance, Accessibility (acessibilidade), Best Practices (boas práticas) e SEO.

A pontuação de 100 não é condição absoluta de publicação nem substitui medições reais e testes manuais.

### 7.2. Acessibilidade

Adotar WCAG 2.2 AA como referência.

Priorizar:

- HTML semântico e hierarquia correta de títulos.
- Navegação integral por teclado.
- Indicadores de foco visíveis.
- Contraste e legibilidade.
- Layout responsivo e suporte a zoom.
- Links descritivos e alvos de interação adequados.
- Compatibilidade com leitores de tela.
- Respeito a `prefers-reduced-motion`.
- Independência de JavaScript no navegador.

Validar com ferramentas automáticas e inspeção manual.

### 7.3. SEO

A configuração estática inclui:

- Títulos e descrições individuais.
- URLs canônicas e `hreflang` recíprocos entre traduções, com `x-default` apontando para `/` nos hubs.
- Sitemap em `/sitemap.xml` gerado no build, incluindo as páginas localizadas e os artigos; redirecionamentos e a página 404 ficam fora.
- `robots.txt` apontando para o sitemap.
- Open Graph e imagens de compartilhamento JPEG (1200 × 630 px) em `public/images/og/`: `default.jpg` como padrão e `consulting-pt.jpg` e `consulting-en.jpg` para a consultoria.
- Dados estruturados JSON-LD de perfil pessoal e artigos.
- Links internos claros e URLs permanentes.

Cada novo artigo deve conter `description` e `date` (data de publicação, formato `YYYY-MM-DD`) no frontmatter; quando houver tradução, usar o mesmo `translationKey` nas duas versões. Artigos sem tradução não devem declarar uma alternativa inexistente. Ao criar uma nova página estática indexável, adicionar seu caminho canônico em `src/pages/sitemap.xml.ts`.

O domínio está verificado no Google Search Console e no Bing Webmaster Tools, com o sitemap enviado a ambas as plataformas. A indexação e o posicionamento são determinados pelos buscadores.

Os feeds RSS em `/pt/rss.xml` e `/en/rss.xml` são gerados a partir da coleção `blog`, ordenados por data de publicação decrescente e anunciados no HTML das páginas localizadas. Cada índice do blog possui um link para seu feed. O conteúdo integral é renderizado a partir do Markdown pelo Astro, sanitizado com `sanitize-html` e publicado com URLs absolutas; a navegação do site é omitida. Nenhum metadado adicional é necessário para o RSS.

Páginas provisórias sem conteúdo substantivo poderão utilizar `noindex` até ficarem prontas.

Não criar páginas vazias apenas para aumentar a quantidade de URLs indexadas.

### 7.4. Preparação para agentes de IA

Priorizar conteúdo integral no HTML, navegação previsível, marcação semântica e informações públicas facilmente identificáveis.

Considerar critérios de avaliação de iniciativas como IsItAgentReady, is-agentic.com e AgentReady, sem transformá-los em requisitos absolutos.

O build gera `/llms.txt` com links e descrições das páginas e artigos públicos, agrupados por idioma. Também gera representações Markdown em `/markdown/`, derivadas do HTML das páginas canônicas do sitemap. Não é necessário manter uma segunda versão dos artigos ou do conteúdo de consultoria.

As Pages Functions entregam Markdown quando o cliente solicita explicitamente `Accept: text/markdown` com preferência igual ou superior à de HTML. O HTML continua sendo o padrão. Respostas negociáveis incluem `Vary: Accept`, `Cache-Control: no-store` e cabeçalhos de segurança; o cabeçalho HTTP `Link` anuncia o Markdown e o RSS do idioma. URLs diretas de Markdown recebem `X-Robots-Tag: noindex` para não competir com as páginas canônicas. Erros de página retornam HTTP 404 também em Markdown.

A negociação exige execução de Functions para as páginas e erros, portanto utiliza a cota do plano Workers. Manter as regras de cache da Cloudflare compatíveis com a negociação (não forçar cache de páginas que retornam `no-store`).

O `llms.txt` é um recurso experimental de descoberta, não um requisito de indexação ou garantia de uso pelos agentes. A política de rastreamento permite indexação e uso do conteúdo para fundamentar respostas de IA, mas não autoriza seu uso para treinamento. Essa preferência é declarada no `robots.txt` por meio de Content Signals e diretivas específicas para crawlers.

Não adicionar MCP, APIs, autenticação ou outros protocolos apenas para obter melhores pontuações em ferramentas de avaliação.

### 7.5. Privacidade e segurança

- Não instalar analytics ou rastreadores por padrão.
- Evitar scripts, fontes e recursos de terceiros sem justificativa.
- Não publicar senhas, tokens, chaves privadas ou dados sensíveis de infraestrutura pessoal.
- Manter dependências atualizadas e revisar novas inclusões.
- Utilizar HTTPS e cabeçalhos de segurança tanto nos recursos estáticos quanto nas Pages Functions.
- Restringir scripts, fontes, imagens e conexões à própria origem com CSP, preservando os estilos inline do Astro.
- Bloquear o enquadramento de páginas por terceiros e o envio do endereço de origem via cabeçalho Referer.
- Preservar as exceções CORS para NIP-05 (Nostr) e WKD.
- Preservar a configuração DNSSEC existente.
- Evitar formulários e coleta de dados sem necessidade.
- Avaliar implicações de privacidade dos endereços públicos de doação.

## 8. Desenvolvimento e validação

A versão real das dependências será registrada em `package.json` e `package-lock.json`.

**Comandos previstos:**

```bash
npm ci
npm run dev
npm run build
npm run preview
```

Para testar a integração com Cloudflare Pages Functions, utilizar Wrangler, preferencialmente de forma isolada quando isso simplificar o ambiente local.

Após `npm run build`, executar `node --test scripts/test-agent-content.mjs` para validar as representações geradas e a negociação por meio de respostas simuladas. No Wrangler ou no domínio publicado, conferir também os cabeçalhos e os códigos HTTP reais:

```bash
curl -I https://joaofogaca.com/llms.txt
curl -I -H 'Accept: text/html' https://joaofogaca.com/pt
curl -I -H 'Accept: text/markdown' https://joaofogaca.com/pt
curl -I -H 'Accept: text/markdown' https://joaofogaca.com/pagina-inexistente
```

Antes de publicar alterações relevantes, verificar geração estática, rotas, redirecionamentos, acessibilidade básica, ausência de JavaScript nas demais páginas, funcionamento da consultoria sem JavaScript e integridade dos recursos públicos.
