# Copiloto Financeiro — Vitrine

Vitrine oficial do Copiloto Financeiro, aplicativo Android de controle financeiro pessoal e familiar.

## Stack atual

- React 19
- React DOM
- Vite
- Tailwind CSS 4
- JSX
- GitHub Actions / GitHub Pages

## Estrutura do projeto

A vitrine é mantida em React/Vite e publicada pelo GitHub Pages. A estrutura pública do projeto é organizada por páginas, com a página inicial em `index.html` e páginas específicas para planos, recursos, segurança, informações sobre o projeto, FAQ e documentos.

Principais arquivos e diretórios:

- `src/App.jsx` — estrutura principal e navegação da aplicação
- `src/content.js` — planos, FAQ e URL da Google Play
- `src/components/Shell.jsx` — cabeçalho, rodapé e estrutura visual
- `src/pages/` — páginas React da vitrine
- `src/styles.css` — identidade visual e responsividade
- `src/main.jsx` — entrada React
- `index.html` — página principal
- `planos.html` — planos
- `recursos.html` — recursos
- `seguranca.html` — segurança
- `sobre.html` — sobre o projeto
- `perguntas-frequentes.html` — perguntas frequentes
- `app.html` e `app-por-dentro.html` — páginas relacionadas à apresentação do aplicativo
- `privacidade.html` — política de privacidade
- `termos.html` — termos
- `excluir-conta.html` — instruções de exclusão de conta
- `layout-experimental.html` — página experimental, fora da estrutura pública e bloqueada para rastreamento

## SEO e rastreamento

- `robots.txt` permite o rastreamento das páginas públicas e bloqueia especificamente `layout-experimental.html`.
- `sitemap.xml` lista as páginas públicas que devem ser descobertas pelos mecanismos de busca.
- As páginas públicas possuem URLs próprias; não há, neste momento, redirecionamentos de páginas antigas nem exclusões baseadas apenas na existência de páginas relacionadas.
- O `layout-experimental.html` não faz parte da navegação pública, não está no sitemap e está bloqueado pelo `robots.txt`.

## Produto

- Android
- Controle financeiro pessoal e familiar
- Sem conexão bancária
- Passes de 30 dias
- Contratação pela Google Play

Google Play: https://play.google.com/store/apps/details?id=br.com.copiloto.financeiro

## Publicação

O projeto é publicado pelo GitHub Pages através do workflow de deploy. Alterar arquivos no repositório cria uma nova versão do código; a versão pública depende da conclusão do build e do deploy do GitHub Actions.

O workflow de publicação executa primeiro o build do React e depois publica o artefato no GitHub Pages. Os commits enviados em sequência não cancelam mais automaticamente a execução anterior: cada execução pode terminar e ficar registrada separadamente no histórico do GitHub Actions.
