# joaofogaca.com

My personal website.

- Site: [joaofogaca.com](https://joaofogaca.com)
- Repositório: [GitHub](https://github.com/fajremvp/joaofogaca.com) · [Espelho no Codeberg](https://codeberg.org/fajre/joaofogaca.com)

## Visão do projeto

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

## Tecnologias e execução local

Astro com geração estática, Markdown, HTML semântico, CSS próprio, npm e Cloudflare Pages. A consultoria utiliza Lenis como melhoria de rolagem.

Com Node.js na versão indicada em [`.node-version`](.node-version):

```bash
npm ci
npm run dev
```

Para gerar e validar a versão de produção, consulte [development](docs/development.md).

## Documentação

| Documento | Escopo |
|---|---|
| [architecture](docs/architecture.md) | Stack, estrutura, URLs e internacionalização |
| [content](docs/content.md) | Organização das páginas, consultoria, artigos e RSS |
| [development](docs/development.md) | Git, ambiente local, testes e tarefas planejadas |
| [deployment](docs/deployment.md) | Cloudflare Pages, histórico e operação |
| [seo](docs/seo.md) | Metadados, sitemap e indexação |
| [accessibility](docs/accessibility.md) | Semântica, interação e critérios de validação |
| [performance](docs/performance.md) | Otimizações e metas |
| [security-privacy](docs/security-privacy.md) | Cabeçalhos, privacidade, identidade criptográfica e WKD |
| [ai-agent-readiness](docs/ai-agent-readiness.md) | Markdown, llms.txt e política de rastreamento |

A documentação técnica permanece no repositório, fora do diretório público do site. Os documentos distinguem implementação atual, decisões permanentes e trabalhos planejados.
