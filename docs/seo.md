# SEO

## Implementação atual

A configuração estática inclui:

- Títulos e descrições individuais.
- URLs canônicas e `hreflang` recíprocos entre traduções, com `x-default` apontando para `/` nos hubs.
- Sitemap em `/sitemap.xml` gerado no build, incluindo as páginas localizadas e os artigos; redirecionamentos e a página 404 ficam fora.
- `robots.txt` apontando para o sitemap.
- Open Graph e imagens de compartilhamento JPEG (1200 × 630 px) em `public/images/og/`: `default.jpg` como padrão e `consulting-pt.jpg` e `consulting-en.jpg` para a consultoria.
- Dados estruturados JSON-LD de perfil pessoal e artigos.
- Links internos claros e URLs permanentes.

Para metadados de novos artigos e traduções, seguir [o fluxo editorial](content.md#publicar-um-artigo). Ao criar uma nova página estática indexável, adicionar seu caminho canônico à lista explícita em [`src/pages/sitemap.xml.ts`](../src/pages/sitemap.xml.ts).

A descoberta de feeds RSS é descrita em [content](content.md#rss). A política de crawler e os arquivos Markdown alternativos estão em [ai-agent-readiness](ai-agent-readiness.md).

Páginas provisórias sem conteúdo substantivo poderão utilizar `noindex` até ficarem prontas; nenhuma rota atual utiliza o componente provisório. O sitemap é explícito para páginas fixas: se uma página se tornar provisória, retirá-la manualmente da lista indexável. A página 404 tem `noindex`; URLs diretas de Markdown recebem `X-Robots-Tag: noindex`.

Não criar páginas vazias apenas para aumentar a quantidade de URLs indexadas.

## Metadados e internacionalização

A implementação central está em [`BaseLayout.astro`](../src/layouts/BaseLayout.astro). As rotas fornecem título, descrição, caminho equivalente e dados opcionais. A URL canônica absoluta é construída a partir do domínio configurado no Astro, sem sufixo .html. Por padrão, o título recebe o sufixo “- João Fogaça”; os hubs desabilitam esse sufixo e usam somente “João Fogaça”, com descrição “Também conhecido na internet como Fajre” e sua equivalente em inglês. O tipo Open Graph é `profile` nos hubs, `article` nos artigos e `website` nas demais páginas.

O layout define `og:locale` e, quando há equivalente, `og:locale:alternate`; utiliza `twitter:card=summary_large_image`; anuncia imagens, MIME, dimensões e texto alternativo. A consultoria possui seus próprios favicons com prefixo `consulting-` e imagens de compartilhamento por idioma; as demais páginas usam os recursos padrão.

- Utilizar `lang="pt-BR"` e `lang="en"` no elemento HTML.
- Não redirecionar visitantes que escolheram manualmente um idioma (ver [architecture](architecture.md#internacionalização)).
- Não criar versões inexistentes de artigos apenas para completar relações `hreflang`.

A relação `hreflang` inclui a própria versão e a alternativa apenas quando esta existe; `x-default` é configurado somente para os hubs. O componente provisório e a 404 não anunciam relações canônicas de conteúdo indexável.

### Dados estruturados

- Hubs: `ProfilePage` com nome, descrição, URL e idioma da página; `mainEntity` é um `Person` identificado por `https://joaofogaca.com/#person`, com nome, nomes alternativos, retrato e perfis externos em `sameAs`.
- Artigos: `BlogPosting` com título extraído do H1, data, descrição, idioma, URL principal e referência ao mesmo autor.
- Não há esquema específico de empresa/serviço para a página de consultoria atualmente. Não inferir informações nem transferir propriedades da pessoa para a página apenas para atender uma ferramenta de pontuação.

### Sitemap e indexação

O sitemap combina as 12 rotas fixas indexáveis com as entradas da coleção `blog`, remove duplicatas, ordena caminhos e escapa XML. Na versão revisada contém 14 URLs. Atalhos, 404, RSS e representações Markdown diretas ficam fora. As URLs do sitemap também determinam quais páginas são convertidas para Markdown; ver [ai-agent-readiness](ai-agent-readiness.md#geração-no-build).

O domínio está verificado no Google Search Console e no Bing Webmaster Tools, com o sitemap enviado a ambas as plataformas, conforme registro do responsável; não há configuração dessas contas no Git. Acompanhamento de cobertura, indexação e posicionamento deve ocorrer nessas ferramentas. Não é possível garantir indexação ou posição nos resultados apenas com a configuração técnica.

## Validação

Verificar o HTML gerado e o domínio publicado quanto a títulos, descrições, canônicas, hreflang, imagens de compartilhamento, favicons, JSON-LD e sitemap. Testar metadados em ambos os idiomas. Revisar o [procedimento pós-deploy](deployment.md#verificação-após-o-deploy) e o status de indexação nos buscadores após mudanças relevantes.
