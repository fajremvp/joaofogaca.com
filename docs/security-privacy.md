# Segurança e privacidade

## Diretrizes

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

O site não inclui código de analytics, tags de rastreamento ou formulários no repositório. O desligamento do Cloudflare Web Analytics e de telemetria local do Astro foi registrado pelo responsável; são configurações externas/locais, não garantias impostas por estes arquivos. Caso necessário, desativar a telemetria do Astro no ambiente local com `npx astro telemetry disable`. O domínio usa HTTPS; a manutenção da configuração DNSSEC e das políticas do painel da Cloudflare é uma responsabilidade operacional, não controlada por este repositório.

A política de rastreamento e bloqueio de crawlers é descrita em [ai-agent-readiness](ai-agent-readiness.md#política-de-rastreamento). Links para terceiros (como WhatsApp, LinkedIn e SimpleX) são acionados pelo visitante; não há integração de rastreamento ou formulário interno. Endereços de doação públicos podem revelar relações entre transações, dependendo do protocolo; a decisão editorial e a distinção entre doações e cobrança comercial estão em [content](content.md#doações).

## Cabeçalhos HTTP

[`public/_headers`](../public/_headers) configura os recursos estáticos. As [Functions](../functions/) aplicam os valores compartilhados de [`security-headers.js`](../src/lib/security-headers.js) explicitamente nos redirecionamentos e respostas de páginas negociáveis/erros tratados. Manter as duas fontes sincronizadas.

| Cabeçalho | Política implementada |
|---|---|
| Content-Security-Policy | `default-src 'none'`; scripts, imagens, fontes e conexões limitados à própria origem; estilos locais e inline permitidos; `object-src 'none'`, `base-uri 'none'`, `frame-ancestors 'none'`, `form-action 'none'` |
| X-Content-Type-Options | `nosniff` |
| X-Frame-Options | `DENY` |
| Referrer-Policy | `no-referrer` |
| Permissions-Policy | câmera, microfone, geolocalização, pagamento e USB desabilitados |
| Cross-Origin-Opener-Policy | `same-origin` |

Os estilos inline são necessários para a saída atual do Astro e estilos de animação da consultoria. As exceções CORS (`Access-Control-Allow-Origin: *`) estão restritas a NIP-05 e arquivos WKD, permitindo consultas por clientes externos. O WKD usa `application/octet-stream` para o certificado binário e `text/plain` para o arquivo policy. Os tipos MIME de RSS, llms.txt e Markdown também são explícitos; veja [deployment](deployment.md).

Não há cabeçalho HSTS declarado nesses arquivos: políticas adicionais eventualmente configuradas pela Cloudflare devem ser verificadas no domínio, sem presumir sua existência a partir do Git.

## Identidade criptográfica

As páginas `/pt/keys` e `/en/keys` disponibilizam:

- Certificado público OpenPGP completo, para consulta e download.
- Fingerprint da chave primária.
- Informações sobre a descoberta automática do certificado público via WKD.

Um único certificado público OpenPGP é compartilhado entre as duas páginas, contendo a chave primária de certificação, as subchaves públicas de assinatura e criptografia e seus vínculos criptográficos. O fingerprint primário é a referência principal de identificação, e os fingerprints das subchaves também são apresentados.

**Princípio de autenticidade:**

> A publicação de uma chave neste domínio não comprova, por si só, sua autenticidade. A confiança deve resultar da verificação do fingerprint por um canal independente e confiável.

A orientação explícita acima ainda não consta no texto público das páginas; sua inclusão é uma melhoria editorial pendente, não uma funcionalidade já implementada.

Publicar somente material público. Nunca incluir chaves privadas ou backups de chaves no projeto.

O WKD utiliza o [método direto](https://datatracker.ietf.org/doc/html/draft-koch-openpgp-webkey-service), com arquivos estáticos em `public/.well-known/openpgpkey/`. Apenas `me@joaofogaca.com` corresponde a um UID do certificado; os demais aliases não são publicados no diretório. O arquivo `policy` está vazio e sinaliza a existência do serviço WKD; não há serviço automatizado de atualização de chaves.

### Manutenção e validação do WKD

Ao atualizar `public/keys/public.asc`, regenerar também sua representação binária no WKD (mantendo o mesmo UID):

```sh
gpg --dearmor < public/keys/public.asc > public/.well-known/openpgpkey/hu/s8y7oh5xrdpu9psba3i5ntk64ohouhga
```

Após o deploy, verificar que `openpgpkey.joaofogaca.com` não resolve para um endereço IP (condição para o método direto) e testar a descoberta em um chaveiro temporário. Consultar A, AAAA e CNAME com `dig`, se disponível:

```sh
dig +short openpgpkey.joaofogaca.com A
dig +short openpgpkey.joaofogaca.com AAAA
dig +short openpgpkey.joaofogaca.com CNAME

wkd_home=$(mktemp -d)
gpg --homedir "$wkd_home" --auto-key-locate clear,wkd --locate-external-keys me@joaofogaca.com
rm -rf "$wkd_home"
```

Comparar o fingerprint retornado com o da chave primária documentado nas páginas de identidade criptográfica.

A publicação da chave OpenPGP não deve ser apresentada como integração nativa de criptografia com o provedor de e-mail.

### Assinaturas digitais

- Não assinar individualmente os artigos por padrão.
- Para documentos específicos, disponibilizar o arquivo e sua assinatura destacada correspondente, como `documento.pdf.asc`.
- Preferir links para os artefatos publicados em locais apropriados, sem transformar o site em um repositório de documentos.

Para verificar o material antes da publicação, executar a partir da raiz:

```bash
gpg --show-keys --with-fingerprint --with-subkey-fingerprint public/keys/public.asc
gpg --dearmor < public/keys/public.asc | cmp - public/.well-known/openpgpkey/hu/s8y7oh5xrdpu9psba3i5ntk64ohouhga
```

Comparar os fingerprints com as duas páginas e com uma referência confiável. O segundo comando verifica a correspondência entre o certificado em ASCII e a representação binária; na ausência de diferenças, `cmp` termina com status zero. Atualizar ambos em conjunto quando houver mudanças relevantes de chave, subchave, expiração ou revogação. Após deploy que altere o material, testar novamente o WKD.

## Nostr NIP-05

[`public/.well-known/nostr.json`](../public/.well-known/nostr.json) publica os identificadores `fajre` e `_` associados à mesma chave pública Nostr. O arquivo está na raiz de protocolos e não recebe prefixo de idioma. O CORS permissivo nesse endpoint viabiliza a consulta por clientes externos. Nenhuma chave privada é necessária para servir esse JSON.

## Manutenção

Revisar dependências regularmente (`npm audit`), sem forçar atualizações incompatíveis e sem tratar uma ausência de alertas como prova de segurança. Verificar cabeçalhos e rotas de produção sempre que alterar a infraestrutura, protocolos de identidade ou middleware. O Dependabot verifica versões de dependências; os alertas e as atualizações de segurança dependem da configuração do GitHub (ver [development](development.md#integração-contínua-ci)). Não há uma suíte automatizada de auditoria de segurança do site.
