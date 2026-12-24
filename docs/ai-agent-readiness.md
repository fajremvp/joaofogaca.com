# Compatibilidade com agentes de IA

## Objetivos

Priorizar conteúdo integral no HTML, navegação previsível, marcação semântica e informações públicas facilmente identificáveis.

Considerar critérios de avaliação de iniciativas como IsItAgentReady, is-agentic.com e AgentReady, sem transformá-los em requisitos absolutos. O `llms.txt` é um recurso experimental de descoberta, não um requisito de indexação ou garantia de uso pelos agentes.

## Geração no build

A integração [`scripts/agent-content.mjs`](../scripts/agent-content.mjs), registrada em `astro.config.mjs`, executa no hook `astro:build:done`. Usa o sitemap como lista de páginas canônicas e lê os HTMLs já renderizados no diretório de saída (não consulta externamente o site).

- Gera `dist/llms.txt` com título, resumo bilíngue, links e descrições extraídos dos metadados, agrupados por idioma, e links opcionais para RSS e sitemap.
- Para cada página, gera `dist/markdown/<caminho>.md`; por exemplo, `/pt` corresponde a `/markdown/pt.md`, e `/pt/cv` a `/markdown/pt/cv.md`. Também gera `dist/markdown/404.md`.
- Converte o elemento `main` usando Domino, Turndown e o plugin GFM (dependências de build), recupera títulos acessíveis das animações, descarta scripts, estilos, SVGs, conteúdo oculto e outros elementos não relevantes; mantém a navegação textual que está no main, preserva conteúdo, links e imagens com URLs absolutas e limita esquemas de URL. Inclui a URL canônica e data de publicação quando disponível no JSON-LD.
- Exige exatamente um `main`, H1, título e descrição nas páginas do sitemap; os caminhos devem usar prefixo pt/en e segmentos em minúsculas, dígitos e hífens. A ausência desse contrato gera erro de build, em vez de publicar uma variante incoerente.
- Não é necessário manter uma segunda versão dos artigos ou do conteúdo de consultoria. Os arquivos gerados não estão versionados nem são editados manualmente. `docs/` é documentação do repositório, não publicada como páginas do site, e não entra no sitemap ou llms.txt.

## Negociação HTTP

[`functions/_middleware.js`](../functions/_middleware.js) entrega Markdown para GET/HEAD quando o cliente solicita explicitamente `Accept: text/markdown` com peso positivo e preferência igual ou superior à de HTML. Um pedido genérico `*/*` sem a preferência explícita continua recebendo HTML. Redirecionamentos são preservados e recursos estáticos conhecidos não são negociados. Quando a variante Markdown esperada não está disponível ou não tem MIME adequado, o middleware mantém a resposta original.

Respostas negociáveis incluem `Vary: Accept`, `Cache-Control: no-store` e cabeçalhos de segurança; o cabeçalho HTTP `Link` anuncia o Markdown e o RSS do idioma. URLs diretas de Markdown recebem `X-Robots-Tag: noindex` para não competir com as páginas canônicas; a resposta negociada de uma página válida não herda esse noindex. Erros comuns tratados pelo middleware preservam o status HTTP 404, também em Markdown, com orientação de retorno à raiz e noindex. Recursos excluídos em `_routes.json` não passam por esse middleware, portanto erros nessas rotas podem ser respondidos em HTML pelo provedor.

O custo operacional e as regras de cache estão em [deployment](deployment.md#roteamento-e-cache).

## Política de rastreamento

A política permite indexação e uso do conteúdo para fundamentar respostas de IA, mas não autoriza seu uso para treinamento. A preferência está declarada em [`public/robots.txt`](../public/robots.txt):

```text
Content-Signal: search=yes, ai-input=yes, ai-train=no
```

O grupo geral permite acesso, exceto `/cdn-cgi/`, e o arquivo anuncia o sitemap. Um grupo explícito utiliza `Disallow: /` para GPTBot, ClaudeBot, CCBot, Applebot-Extended, Google-Extended, Bytespider, meta-externalagent e Amazonbot. Esses identificadores não definem necessariamente finalidades exclusivas de treinamento: bloquear Google-Extended também pode restringir certos usos de fundamentação de respostas. A política declara preferências, não garante que cada crawler obedeça às regras.

A configuração operacional registrada pelo responsável na Cloudflare permite pesquisa e agentes, bloqueia crawlers classificados como treinamento e desativa Bot Preference Sync, para manter o arquivo gerenciado pelo Git. Essas opções são externas ao código e podem mudar; conferir no painel se houver divergência entre o arquivo versionado e o servido. Não bloquear agentes de consulta indiscriminadamente apenas por utilizarem IA. Manter [security-privacy](security-privacy.md) como referência para outras políticas.

## Validação e escopo

Executar os testes automatizados descritos em [development](development.md#validação) e as requisições HTTP de [deployment](deployment.md#verificação-após-o-deploy). Validar também os links de llms.txt e a leitura do conteúdo integral sem recursos interativos, incluindo as páginas de consultoria.

As avaliações externas de compatibilidade já foram realizadas antes e depois da introdução desses recursos; podem ser repetidas com [IsItAgentReady](https://isitagentready.com/) e [Is Agentic](https://is-agentic.com/). Não interpretar a pontuação como garantia de acesso de todos os agentes, nem uma recomendação genérica (como quantidade mínima de texto na página inicial) como defeito automático.

Não há MCP, WebMCP, A2A, DNS-AID, API de busca para agentes, autenticação, catálogo de agentes ou protocolos de comércio implementados. Não adicionar esses recursos ou páginas redundantes somente para obter pontuações maiores. Instruções adicionais específicas de uso para agentes e outros protocolos permanecem opcionais, condicionados a necessidade concreta.
