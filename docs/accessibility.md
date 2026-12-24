# Acessibilidade

## Referência e diretrizes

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

## Implementação atual

- `BaseLayout.astro` define o idioma do documento e a viewport; as rotas utilizam `main`, o blog usa `article` e a navegação institucional usa `nav` com rótulo. A troca de idioma inclui `lang` e `hreflang` quando há link de tradução.
- [`base.css`](../src/styles/base.css) mantém foco visível, sublinhado em links, imagens responsivas, rolagem horizontal de blocos de código e quebra de códigos longos inline (inclusive endereços e fingerprints).
- Nas páginas de doação, códigos QR têm alternativas textuais e os endereços permanecem disponíveis como texto.
- A consultoria utiliza link para saltar ao conteúdo, seções com nomes acessíveis, cabeçalhos semânticos, listas, links reais para contato, ícones decorativos ocultos de tecnologias assistivas e menu `details/summary` com nome acessível. O retrato tem `alt=""` pois é tratado como decorativo no contexto do texto de apresentação; os QR codes continuam com alternativas significativas.
- Os títulos animados preservam o nome acessível: a pergunta possui um H2 semântico separado das letras decorativas; o H2 de serviços possui `aria-label`. As regiões de cartões são focáveis e possuem rótulos.
- A animação de sobreposição de serviços não intercepta os links de contato ao final: CSS desativa a captura de ponteiro na cena sobreposta, permite seleção nos cartões e eleva o contato sob foco. O script ajusta navegação por âncoras e foco, sem substituir a ativação comum dos links.
- O CSS oferece alternativas para movimento reduzido, tela curta ou ausência de suporte a animações por rolagem. Nem toda melhoria visual depende de JavaScript: a prioridade é manter leitura e contato disponíveis sem ele.

A existência desses mecanismos não constitui certificação WCAG 2.2 AA. A referência é uma meta contínua, sujeita a validação manual.

## Procedimento de validação

Testar as duas versões da consultoria em Firefox e Chromium, com teclado, toque, movimento reduzido, zoom e JavaScript desativado; verificar telas estreitas e janelas de desktop com pouca altura, inclusive a chamada inicial em inglês. Conferir ordem e visibilidade do foco, abertura e fechamento do menu, navegação direta às seções, leitura dos onze serviços e funcionamento dos links de currículo, LinkedIn, WhatsApp e e-mail sem elementos invisíveis sobrepostos. Em JavaScript desabilitado, o fechamento programático do menu e os ajustes especializados de posição/foco deixam de atuar; os controles nativos devem continuar utilizáveis.

Repetir também testes nas páginas textuais: estrutura de títulos, idioma, navegação, contraste, imagens, links, zoom e códigos longos. Ferramentas automáticas (como Lighthouse) complementam, mas não substituem leitura por tecnologia assistiva e testes de tarefas reais. Veja [performance](performance.md) para métricas e [development](development.md#validação) para o fluxo de validação.
