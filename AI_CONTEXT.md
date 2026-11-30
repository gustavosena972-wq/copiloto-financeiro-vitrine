# AI Context — Copiloto Financeiro

## Objetivo
Este repositório contém a vitrine oficial do Copiloto Financeiro, aplicativo Android de controle financeiro pessoal e familiar.

Qualquer IA que alterar o projeto deve ler este arquivo antes de modificar código.

## Regra principal
Preserve a separação entre:
1. conteúdo/produto;
2. páginas e estrutura pública;
3. componentes reutilizáveis;
4. design system;
5. SEO e URLs;
6. build/deploy.

Uma mudança visual não deve exigir alteração de SEO ou URLs.

## Design atual
O padrão visual oficial atual é o estilo da versão Grok consolidada no projeto:
- fundo creme claro;
- tipografia editorial com Fraunces para títulos;
- Outfit para interface e textos;
- azul profundo como ação principal;
- azul claro como cor de apoio;
- texto preto/escuro;
- linhas e bordas discretas;
- cartões claros sobre o fundo creme;
- bastante espaço vertical;
- aparência editorial, limpa e sóbria;
- responsividade obrigatória.

Não introduza outra identidade visual sem solicitação explícita.

## Conteúdo
Informações de produto devem ter uma fonte única sempre que possível.
Preços, limites de membros, recursos, FAQ e URL da Google Play não devem ser copiados manualmente para vários arquivos sem necessidade.

## Alterações
Antes de editar:
- localize a fonte de verdade;
- verifique se a informação aparece em mais de uma página;
- preserve URLs públicas;
- preserve canonical, sitemap e robots quando a URL não mudou;
- não altere backend;
- não invente funcionalidades ou informações técnicas.

Depois de editar:
- verifique desktop e mobile;
- verifique links;
- verifique build;
- verifique páginas públicas;
- procure duplicações ou contradições introduzidas pela mudança.

## Regra para novas páginas
Uma nova página deve reutilizar Navbar, Footer, botões, tipografia, tokens e componentes existentes sempre que possível.
Não crie uma nova identidade visual dentro de uma única página.

## Regra para mudanças de layout
Se a solicitação for visual, prefira alterar:
- tokens;
- componentes;
- estilos compartilhados.

Não replique a alteração manualmente em cada página.

## Regra para conteúdo comercial
Se preço, plano, limite, recurso ou condição comercial mudar, atualize a fonte de dados correspondente e procure todas as referências duplicadas antes de concluir.

## Não fazer
- não criar um segundo design system;
- não introduzir bibliotecas sem necessidade;
- não reescrever o projeto inteiro para uma alteração pontual;
- não remover páginas públicas sem evidência;
- não mudar URLs apenas por estética;
- não substituir o conteúdo aprovado por texto genérico;
- não adicionar comentários desnecessários ao CSS.

## Estado atual
O projeto ainda possui uma combinação de React/Vite e páginas HTML estáticas. A padronização será incremental. Não remover arquivos legados ou páginas estáticas apenas por parecerem redundantes: primeiro verificar dependências, navegação e deploy.
