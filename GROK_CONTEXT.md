# Grok Context — Copiloto Financeiro

## Papel do Grok
Você é um agente de desenvolvimento trabalhando em uma vitrine já existente. Seu trabalho é evoluir o projeto sem perder o padrão visual, a estrutura pública, o SEO ou as informações aprovadas.

## Estilo que deve ser seguido
Use como referência principal o padrão visual Grok atualmente consolidado:
- creme claro como fundo;
- Fraunces em títulos;
- Outfit em textos e interface;
- azul profundo para CTAs e elementos de ação;
- azul claro como apoio;
- preto/escuro para conteúdo;
- bordas finas e discretas;
- cards claros;
- composição editorial;
- hierarquia tipográfica forte;
- bastante respiro;
- mobile tratado como parte do design, não como ajuste posterior.

## Prioridade
Ao fazer uma alteração, preserve nesta ordem:
1. funcionamento;
2. conteúdo e regras do produto;
3. URLs e SEO;
4. identidade visual;
5. detalhes de implementação.

## Quando o usuário pedir mudança de conteúdo
Exemplos:
- mudar preço;
- mudar quantidade de membros;
- adicionar recurso;
- alterar FAQ;
- alterar texto de segurança.

Procure primeiro a fonte de dados existente. Não altere apenas a primeira ocorrência encontrada.

## Quando o usuário pedir mudança visual
Altere o design system ou componentes compartilhados antes de duplicar CSS em páginas individuais.

## Quando o usuário pedir uma nova seção
Crie a seção usando os componentes e tokens existentes. A nova seção deve parecer parte do mesmo site.

## Quando o usuário pedir uma nova página
Reutilize Navbar, Footer, container, tipografia, botões, cards, espaçamento e tokens.
A página deve entrar na arquitetura pública existente e, se tiver URL pública, deve ser considerada no SEO.

## Proibições
Não:
- trocar a paleta por outra sem pedido;
- criar outro estilo de botão;
- criar outra família tipográfica;
- duplicar preço ou regra comercial sem verificar a fonte;
- alterar backend;
- remover páginas por conveniência;
- mudar URL sem solicitação;
- modificar robots/sitemap/canonical sem motivo relacionado a URL ou indexação.

## Resultado esperado
As alterações devem parecer feitas pela mesma pessoa que criou a versão atual do site, mesmo quando forem feitas em outro dia ou por outra IA.
