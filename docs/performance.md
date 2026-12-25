# Desempenho

## Diretrizes e metas

Priorizar entrega estática, CSS enxuto, tipografia eficiente, imagens otimizadas, JavaScript restrito à exceção prevista para consultoria e mínimo de recursos externos.

**Metas de Core Web Vitals:**

- LCP ≤ 2,5 s.
- INP ≤ 200 ms.
- CLS ≤ 0,1.

Buscar pontuação máxima nas quatro categorias do Lighthouse: Performance, Accessibility (acessibilidade), Best Practices (boas práticas) e SEO.

A pontuação de 100 não é condição absoluta de publicação nem substitui medições reais e testes manuais.

Esses limites são metas de experiência real, não valores comprovados permanentemente pelo código ou substituíveis por uma execução do Lighthouse.

## Implementação atual

- Geração estática, sem SSR de conteúdo. As Functions entregam os arquivos estáticos ou suas representações alternativas; consulte [architecture](architecture.md) e [deployment](deployment.md).
- O CSS base é compartilhado e reduzido; não há fontes externas nas páginas textuais. O CSS de consultoria e o CSS de Lenis são importados somente no componente de consultoria. A configuração atual desativa a minificação de CSS do Vite; não presumir que essa minificação está ativa.
- O retrato de consultoria usa WebP com dimensões declaradas de 1330 × 1182, `fetchpriority="high"`, `srcset` com larguras 480, 768, 1024 e 1330 pixels e `sizes` adaptado à tela. As variantes existentes ficam em `public/images/`. Ícones e imagens não precisam de serviços externos.
- A fonte Inter variável é local, em WOFF2. O subconjunto latino (`InterVariable-latin.woff2`) recebe preload nas páginas de consultoria e faixa Unicode específica; a versão completa (`InterVariable.woff2`) cobre caracteres adicionais. Ambas utilizam `font-display: optional` para reduzir trocas tardias e deslocamentos de layout. O corpo da consultoria usa a pilha de fontes do sistema; Inter é utilizado nos títulos e outros elementos visuais definidos pelo CSS. A licença SIL OFL 1.1 dos arquivos está em [`public/fonts/OFL.txt`](../public/fonts/OFL.txt).
- Lenis é importado dinamicamente, apenas em janelas com largura mínima de 20rem, altura mínima de 36rem, ponteiro fino, capacidade de hover e sem preferência por movimento reduzido. Suaviza apenas rolagem por roda, sem sincronizar toque nem suavizar teclado. O carregamento é local e há retorno à rolagem nativa se a importação falhar ou as condições mudarem.
- As animações visuais da consultoria são CSS; a descrição das cenas e interações está em [content](content.md#consultoria). A compatibilidade usa consultas de suporte e media queries, sem adicionar uma biblioteca de animações.
- Os QR codes são WebP dimensionados pelo CSS base. Os recursos de compartilhamento social são JPEG e estão descritos em [seo](seo.md).

## Validação e manutenção

Após mudanças de layout, assets ou dependências, gerar o build e inspecionar os recursos produzidos. Testar Lighthouse/PageSpeed Insights nas versões PT e EN, em desktop e celular; observar LCP, CLS e INP conforme houver dados de campo. Conferir tamanho dos recursos, carregamento do retrato, renderização com conexão lenta e estabilidade de layout. Não introduzir rastreadores para medir desempenho por padrão.

A CI executa Lighthouse sobre três arquivos do build local (hub PT, primeiro artigo PT e consultoria EN), no perfil móvel padrão, com três medições por página. O arquivo [`lighthouserc.json`](../lighthouserc.json) define avisos para medianas inferiores a 90 em desempenho e 95 em acessibilidade, boas práticas e SEO. Esses avisos e falhas da ferramenta não bloqueiam build ou merge por si só. Relatórios HTML e JSON são armazenados como artefato no GitHub, sem envio a um serviço de relatórios externo. As URLs locais incluem `.html` porque o servidor estático do Lighthouse não reproduz as Cloudflare Pages Functions, cabeçalhos HTTP ou URLs canônicas de produção.

A pontuação de laboratório varia com condições de teste. Revisar também a usabilidade da consultoria em janelas baixas e dispositivos móveis, sem sacrificar conteúdo ou acessibilidade para otimizar métricas.
