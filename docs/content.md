# Conteúdo e seções

## Organização editorial

São utilizadas Astro Content Collections com o carregador `glob()` para organizar os artigos e as páginas institucionais, exceto a interface personalizada de consultoria.

As páginas institucionais e os índices do blog são mantidos em Markdown, sem frontmatter ou schema obrigatórios. O conteúdo mantém os links de navegação, retorno ao início e troca manual de idioma quando aplicáveis. Os metadados HTML permanecerão sob responsabilidade das rotas e layouts Astro.

Os artigos utilizam schema para validar `description`, `date` (formato `YYYY-MM-DD`, entre aspas no YAML) e o campo opcional `translationKey`. Seus títulos são extraídos dos cabeçalhos `H1`, enquanto os slugs são derivados dos nomes dos arquivos. A coleção `blog` utiliza `glob()` e as rotas são geradas estaticamente por `getStaticPaths()`. O autor atribui manualmente o mesmo `translationKey` às traduções; [a rota de artigos](../src/pages/%5Blang%5D/blog/%5Bslug%5D.astro) encontra automaticamente a entrada do outro idioma, sem exigir uma versão correspondente para cada artigo.

Evitar armazenar experiências, artigos ou textos extensos em objetos TypeScript ou JSON. A exceção atual é o conteúdo localizado de consultoria, mantido no componente próprio devido à composição visual.

Não utilizar MDX inicialmente. Componentes específicos poderão ser incorporados posteriormente, se Markdown convencional se mostrar insuficiente.

Arquivos de configuração devem permanecer pequenos. Não criar sistemas próprios de gerenciamento de conteúdo, bibliotecas internas ou abstrações para funcionalidades ainda inexistentes.

As fontes estão em [`src/content/pages/`](../src/content/pages/) e [`src/content/blog/`](../src/content/blog/). Rotas e atalhos: [architecture](architecture.md#estrutura-de-urls-e-idiomas).

## Hub

O hub é extremamente minimalista, semelhante em simplicidade a uma página HTML com CSS básico ou a um Linktree pessoal.

**Implementado:**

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

Os dois endereços pertencem à mesma infraestrutura de e-mail e não representam identidades separadas.

Os arquivos são `pt/hub.md` e `en/hub.md` na coleção `pages`. O hub também contém e-mails pessoais, SimpleX e links para GitHub, Codeberg, LinkedIn, YouTube, Reddit e Nostr. A base visual compartilhada fica em [`base.css`](../src/styles/base.css): largura máxima de 50rem, corpo branco, texto preto, altura de linha 1,6 e espaçamento responsivo. Os demais documentos textuais usam essa mesma base. O nome e a descrição dos hubs são definidos nas rotas; os metadados estão em [seo](seo.md).

## Currículo

Currículo público, geral e bilíngue, disponível em `/pt/cv` e `/en/cv`, com conteúdo mantido em Markdown.

A página apresenta identificação e contatos profissionais, experiências, formação acadêmica, projetos relevantes, habilidades e idiomas.

Priorizar clareza, verificabilidade e leitura rápida. O currículo deve atender recrutadores e potenciais parceiros sem se transformar em um inventário extenso de ferramentas.

A versão pública não exige um resumo profissional específico. Currículos em PDF poderão ser preparados e adaptados para oportunidades concretas, com seleção de experiências, competências e uma apresentação direcionada quando pertinente.

Certificações, publicações científicas e contribuições relevantes a projetos open source poderão ser incluídas conforme existirem resultados verificáveis, preferencialmente acompanhados de referências públicas.

A apresentação deve permanecer documental, acessível e consistente entre os idiomas, sem exigir que as duas versões sejam traduções literais.

Não incluir experiências, títulos, níveis de proficiência ou resultados que não possam ser demonstrados.

Fontes: `pt/cv.md` e `en/cv.md`. Os endereços profissionais são os mesmos da consultoria. O projeto [Homelab](https://github.com/fajremvp/homelab) continua listado como experiência de projeto no CV; isso não implica oferta de serviços autohospedados ativos pelo site.

## Consultoria

Página dedicada à apresentação de serviços e à captação de potenciais clientes.

Pode utilizar identidade visual própria, mais moderna e comercial que o restante do site, sem exigir outro domínio, repositório ou aplicação.

O conteúdo localizado e a estrutura são mantidos em [`ConsultingPage.astro`](../src/components/ConsultingPage.astro), usado pelas duas rotas. A seção está publicada e não é mais provisória. Os detalhes técnicos de animação, fontes e imagens são descritos abaixo e em [performance](performance.md).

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

O conteúdo continua sujeito a revisão e evolução conforme os serviços forem definidos. Melhorar a experiência móvel e a clareza da proposta comercial permanece trabalho editorial e de UX, não uma funcionalidade nova já entregue.

### Composição implementada

- Cabeçalho aderente durante a rolagem (`position: sticky`), com link para o hub, navegação por seções e alternância de idioma; abaixo de 64rem a navegação passa ao menu nativo `details/summary`.
- `#intro`: retrato, proposta de valor, apresentação e chamada para conversa inicial gratuita.
- `#problems`: doze situações distribuídas em três grupos (processos e gestão, sistemas e operação, presença e crescimento), com apresentação visual em balões.
- `#services`: onze serviços, divididos em duas listas (seis e cinco cartões), abrangendo processos, planejamento estratégico, IA e automação, sistemas de gestão, software, integrações, dados, infraestrutura, segurança, presença digital e implementação/treinamento.
- `#contato`: apresentação profissional, links para currículo e LinkedIn, explicação da análise inicial gratuita e contato por WhatsApp ou e-mail. A chamada inicial aponta para essa seção; não existe formulário, integração de agenda ou envio automático.

A identidade visual utiliza branco, cinza e azul, fontes locais e ícones SVG de linha. Em navegadores e dimensões compatíveis, [`consulting.css`](../src/styles/consulting.css) aplica transições orientadas pela rolagem: abertura com desfoque, entrada dos balões, transição entre títulos, passagem horizontal das duas listas e saída lateral dos cartões para revelar o contato. O CSS possui alternativas em fluxo normal, grade ou rolagem horizontal manual (quando aplicável) e regras específicas para janelas baixas, celulares e redução de movimento.

O JavaScript é melhoria progressiva: inicializa Lenis de forma condicional, ajusta destinos das âncoras nas cenas sobrepostas, transfere foco para a seção alcançada, interrompe inércia ao navegar e fecha o menu compacto com Escape, clique externo ou mudança de largura. Links comuns e cliques com modificadores são preservados. Sem JavaScript, a navegação por âncoras e o menu nativo continuam disponíveis. Consulte [accessibility](accessibility.md) para os critérios de teste.

## Blog

O blog possui apresentação textual extremamente simples, inspirada na densidade informacional do Hacker News, mas com identidade visual própria.

A prioridade é o conteúdo, não a interface.

**Listagem de artigos:**

- Links de títulos em formato compacto, precedidos da data (`DD/MM/YYYY` em PT e `YYYY-MM-DD` em EN).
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

Categorias e outros metadados editoriais não são obrigatórios; o contrato de metadados está em [Organização editorial](#organização-editorial).

Categorias e paginação não existem atualmente e só deverão ser implementadas quando o volume de conteúdo justificar.

### Publicar um artigo

1. Criar um arquivo Markdown em `src/content/blog/pt/` ou `src/content/blog/en/`, com nome estável em minúsculas, dígitos e hífens. A integração Markdown exige esse formato de caminho.
2. Incluir `date` e `description` no frontmatter e um H1 no corpo. Por exemplo, a versão portuguesa existente começa assim:

   ```markdown
   ---
   date: "2026-12-11"
   description: "A história por trás do nome Fajre."
   translationKey: fajre-name-origin
   ---

   # De onde veio o nome Fajre?
   ```

3. Seguir a navegação do artigo existente (link de retorno ao blog e, se existir tradução, link manual para o outro idioma). O `translationKey` é opcional e deve ser compartilhado somente entre versões equivalentes.
4. Atualizar o índice manual `src/content/pages/pt/blog.md` ou `src/content/pages/en/blog.md`. O índice não é derivado automaticamente da coleção.
5. Executar a [validação do build](development.md#validação). Sitemap, RSS e representações para agentes são gerados automaticamente.

### RSS

Implementado com [`src/pages/[lang]/rss.xml.ts`](../src/pages/%5Blang%5D/rss.xml.ts), `@astrojs/rss` e [`rss-content.ts`](../src/lib/rss-content.ts). Os feeds RSS 2.0 estão em `/pt/rss.xml` e `/en/rss.xml`, filtrados por idioma e ordenados por data decrescente (com desempate por ID). A data de publicação é convertida a partir da meia-noite no fuso fixo UTC−03:00; o título vem do primeiro H1 e o link é canônico. O canal inclui idioma e link Atom para si próprio.

O Astro renderiza o conteúdo completo dos artigos no build via `experimental_AstroContainer`. `sanitize-html` remove navegação, scripts, estilos e elementos não editoriais, limita tags e atributos, converte URLs de links e imagens em absolutas e descarta protocolos não permitidos. O resultado é publicado em `content:encoded` para leitura integral fora do site. Nenhum campo adicional ao frontmatter do artigo é exigido; a descrição do canal é localizada. O feed é anunciado no HTML e via cabeçalho HTTP, além dos links manuais nos índices.

## Doações

Páginas estáticas em português e inglês destinadas a contribuições voluntárias, com endereços e QR codes para:

- Bitcoin.
- Lightning.
- Monero.
- Pix.

Os endereços e as chaves de recebimento estão disponíveis em texto selecionável, acompanhados de QR codes. Não adicionar JavaScript apenas para oferecer botões de cópia automática. Nunca publicar seeds, chaves privadas ou credenciais financeiras.

Os endereços públicos de doação não serão utilizados como instruções de cobrança por serviços. Pagamentos comerciais serão tratados individualmente, podendo utilizar endereços específicos por transação em criptomoedas.

As regras sobre dados sensíveis e os riscos dos endereços públicos estão em [security-privacy](security-privacy.md).

Fontes: `pt/doacoes.md` e `en/donations.md`; imagens `public/images/qr-{btc,ln,xmr,pix}.webp`. Os dois idiomas usam os mesmos dados de recebimento, sem duplicá-los nesta documentação. Não há processamento de pagamentos no site.

## Identidade criptográfica

As páginas `pt/keys.md` e `en/keys.md` da coleção `pages` publicam a identidade OpenPGP, link para o certificado, fingerprints da chave primária e subchaves, e informação resumida sobre WKD. A identidade Nostr é referenciada no hub. A gestão do certificado, autenticidade, protocolos e procedimentos operacionais estão em [security-privacy](security-privacy.md#identidade-criptográfica). A orientação explícita de verificação por canal independente é uma decisão de segurança ainda não incorporada ao texto das páginas.

## Páginas provisórias

O componente `ComingSoon.astro` permanece no projeto para eventual uso, com mensagem localizada e `noindex`, mas não é utilizado por nenhuma rota atual. Não criar páginas vazias para aumentar artificialmente a quantidade de URLs.
