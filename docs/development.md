# Desenvolvimento e validação

## Versionamento

O projeto mantém um repositório no GitHub e um [espelho no Codeberg](https://codeberg.org/Fajre/joaofogaca.com), com branch principal `main`.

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

## Ambiente

Usar Node.js na versão registrada em [`.node-version`](../.node-version) (24.19.0 na implementação revisada). [`package.json`](../package.json) declara `engines.node >=22.23.4`; o lockfile fixa a resolução das dependências. Executar os comandos da raiz do repositório. `npm run astro` permite chamar a CLI do Astro, se necessário.

## Validação

A versão real das dependências está registrada em `package.json` e `package-lock.json`.

**Comandos disponíveis:**

```bash
npm ci
npm run dev
npm run build
npm run preview
```

Para testar as Cloudflare Pages Functions, utilizar Wrangler de forma isolada. `npm run dev` e `npm run preview` servem o Astro, não reproduzem os redirecionamentos e a negociação HTTP das Functions. Após o build, executar `npx wrangler pages dev dist` na raiz do projeto. Wrangler não é dependência do projeto.

Após `npm run build`, executar `node --test scripts/test-agent-content.mjs` para validar as representações geradas e a negociação por meio de respostas simuladas. Os testes existentes verificam cada rota do sitemap, representações Markdown, preferências Accept, cabeçalhos, HEAD, erros 404, atalhos, exclusões de assets, RSS e ProfilePage. Eles simulam a camada de assets: não substituem uma verificação real com Wrangler ou em produção. Os comandos HTTP específicos estão em [Publicação](deployment.md#verificação-após-o-deploy).

Antes de publicar alterações relevantes, verificar geração estática, rotas, redirecionamentos, acessibilidade básica, ausência de JavaScript nas demais páginas, funcionamento da consultoria sem JavaScript e integridade dos recursos públicos.

Confirmar também o sitemap, os dois feeds, as representações Markdown e a identidade criptográfica quando afetada. Os procedimentos específicos estão em [SEO](seo.md), [Agentes de IA](ai-agent-readiness.md) e [Segurança e privacidade](security-privacy.md).

## Próximas etapas

O build automatizado pelo provedor já existe. **CI de validação independente ainda não foi implementado**: não há workflows de GitHub Actions, configuração de CI no Codeberg ou script npm de teste no repositório. O comando Node acima já pode ser executado manualmente ou incorporado futuramente ao CI, junto a `npm ci` e `npm run build`. Não confundir o deploy automático com essa validação independente.

Prioridades restantes: revisar conteúdo e usabilidade móvel da consultoria, expandir publicações, acompanhar indexação e realizar manutenção periódica de dependências, segurança, acessibilidade e desempenho. Não tratar propostas futuras como funcionalidades disponíveis.
