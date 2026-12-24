# Publicação e infraestrutura

## Cloudflare Pages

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

Os valores de produção acima são o registro operacional do projeto. Vinculação Git, branch, DNS e configurações de painel não são declarados em um arquivo de configuração Wrangler no repositório. Não confundir a configuração documentada com uma auditoria independente das opções do painel.

### Roteamento e cache

[`public/_routes.json`](../public/_routes.json) inclui `/*` e exclui `/_astro/*`, `/fonts/*`, `/images/*`, `/keys/public.asc`, `/.well-known/*`, `/cdn-cgi/*`, `/markdown/*`, llms.txt, robots.txt, sitemap.xml, ambos os feeds RSS e os favicons normais e de consultoria. A exclusão do certificado é exata para preservar o atalho `/keys`. Se novos recursos estáticos forem adicionados, revisar as exclusões conforme necessário.

O middleware é executado nas solicitações não excluídas; por isso, páginas e erros comuns consomem a cota de Functions/Workers, inclusive solicitações HTML comuns. Não forçar cache de respostas negociáveis ou redirecionamentos que definem `Cache-Control: no-store`. A [architecture](architecture.md#internacionalização) descreve a negociação de idioma; [ai-agent-readiness](ai-agent-readiness.md) descreve a negociação de formato. Os cabeçalhos de segurança estão em [security-privacy](security-privacy.md#cabeçalhos-http).

## Histórico de publicação

A versão inicial de `joaofogaca.com` foi publicada em 21/11/2026, substituindo o [portfólio baseado no shellfolio](https://github.com/fajremvp/fajre-shellfolio).

O site é hospedado no Cloudflare Pages, com domínio `https://joaofogaca.com` e publicação automática a partir da branch `main`.

A implantação inicial incluiu:

- Hubs localizados em português e inglês.
- Currículo, páginas de doações e identidade criptográfica.
- Rotas de blog e consultoria com conteúdo provisório.
- Navegação e alternância manual de idioma.
- Redirecionamentos por idioma no Cloudflare Pages.
- Publicação do certificado público OpenPGP e da identificação Nostr NIP-05.

Após a implantação inicial, blog e consultoria receberam conteúdo efetivo; foram adicionados WKD, SEO técnico, RSS integral bilíngue e recursos para agentes de IA. A revisão de conteúdo e a manutenção operacional continuam, conforme [development](development.md#próximas-etapas).

## Verificação após o deploy

Os exemplos a seguir podem ser usados no domínio publicado; no ambiente Wrangler local, trocar a origem por `http://localhost:8788` (ou a porta indicada no terminal).

```bash
curl -I -H 'Accept-Language: pt-BR' https://joaofogaca.com/
curl -I -H 'Accept-Language: en' https://joaofogaca.com/consultorias
curl -IsS -H 'Accept: text/html' https://joaofogaca.com/pt
curl -IsS -H 'Accept: text/markdown' https://joaofogaca.com/pt
curl -isS -H 'Accept: text/markdown' https://joaofogaca.com/pagina-inexistente
curl -I https://joaofogaca.com/llms.txt
curl -I https://joaofogaca.com/markdown/pt.md
curl -I https://joaofogaca.com/pt/rss.xml
curl -I https://joaofogaca.com/en/rss.xml
curl -I https://joaofogaca.com/sitemap.xml
curl -fsS https://joaofogaca.com/robots.txt
```

Esperado: os dois primeiros comandos retornam 302 para `/pt` e `/pt/consultorias`; HTML e Markdown canônicos retornam 200 com respectivos tipos MIME, `Vary: Accept` e cabeçalhos de descoberta; a página inexistente retorna 404 com corpo Markdown e `noindex`. Os demais recursos devem estar disponíveis com tipo MIME apropriado. Na URL Markdown direta, verificar também `X-Robots-Tag: noindex`. Conferir o conteúdo de respostas GET, não apenas os status de HEAD.

Para alterações de identidade criptográfica, realizar a verificação adicional descrita em [security-privacy](security-privacy.md#manutenção-e-validação-do-wkd).
