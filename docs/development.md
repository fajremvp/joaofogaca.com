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

## Integração contínua (CI)

O workflow [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) é executado em pushes na `main` e pull requests destinados a ela, em um runner Ubuntu do GitHub. Utiliza a versão indicada em `.node-version`, cache npm, permissões somente de leitura do conteúdo e actions fixadas por SHA. Instala as dependências com `npm ci`, executa `npm run build` e os cinco testes Node descritos acima. Falhas nesses passos reprovam a CI.

Em seguida, executa Lighthouse CI como diagnóstico não bloqueante. Os relatórios ficam disponíveis por 14 dias nos artefatos da execução, quando gerados; não são enviados ao armazenamento público do Lighthouse. Consulte [performance](performance.md#validação-e-manutenção) para o escopo e os critérios. A ferramenta é instalada sob demanda no runner, em versão explícita no workflow, sem alterar as dependências do site; revisar essa versão manualmente.

O arquivo [`.github/dependabot.yml`](../.github/dependabot.yml) configura verificações semanais de versões para npm e GitHub Actions na branch padrão `main`, com atualizações menores e correções agrupadas e alterações major separadas. Revisar os pull requests e os resultados da CI antes de mesclar; não há merge automático. Habilitar o grafo de dependências, os alertas e as atualizações de segurança do Dependabot nas configurações do GitHub.

A CI é independente do deploy automático do Cloudflare Pages, que continua como antes. Não há CI própria no Codeberg. Para preservar o fluxo atual de push direto na `main`, a proteção por checks obrigatórios é opcional; se adotada, utilizar pull requests para validar antes do merge.

## Próximas etapas

Prioridades restantes: revisar conteúdo e usabilidade móvel da consultoria, expandir publicações, acompanhar indexação e realizar manutenção periódica de dependências, segurança, acessibilidade e desempenho. Não tratar propostas futuras como funcionalidades disponíveis.
