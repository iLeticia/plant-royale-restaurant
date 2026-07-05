# Projeto Web Responsivo - Plant Royale Restaurant

## 🧾 Descrição

Este projeto foi desenvolvido como parte do meu processo de aprendizado em desenvolvimento Front-End. Trata-se de um website responsivo com 4 páginas interligadas (Início, Menu, Sobre Nós e Contato), criado para praticar conceitos de HTML, CSS e JavaScript. O projeto conta com layout adaptável, menu de navegação funcional, formulário de reserva/contato com validação em JavaScript, efeitos interativos e aplicação de princípios básicos de SEO.

## 🛠️ Tecnologias Utilizadas

- **HTML5** – estrutura semântica das 4 páginas
- **CSS3** – estilização com foco em responsividade, variáveis de cor/tipografia e organização visual
- **JavaScript (ES6)** – validação de formulários e interações dinâmicas, sem dependência de bibliotecas externas
- **Media Queries** – adaptação para diferentes tamanhos de tela (mobile, tablet e desktop)
- **Boas práticas de SEO básico** – uso de metadados únicos por página, tags semânticas e estruturação adequada


## 🔧 Funcionalidades Implementadas

- ✅ Site com **4 páginas interligadas** (`index.html`, `menu.html`, `sobre.html`, `contato.html`), compartilhando cabeçalho, rodapé e identidade visual
- ✅ **Layout responsivo** com `@media queries`
- ✅ **Menu de navegação funcional** entre as páginas, com indicação visual da página ativa e versão off-canvas para mobile
- ✅ **Formulário de reserva/contato** com campos obrigatórios (nome, telefone, número de pessoas, data e horário) e mensagens de validação via JavaScript, sem recarregar a página
- ✅ **Validação de e-mail** no formulário de newsletter (presente no rodapé das 4 páginas)
- ✅ **Efeitos interativos em JavaScript puro**:
  - Slider automático do hero na página Início (com navegação manual)
  - Menu mobile off-canvas (abrir/fechar com overlay)
  - Header que aparece/esconde conforme o sentido do scroll, com botão "voltar ao topo"
  - Efeito parallax ao mover o mouse na seção "Sobre Nós"
- ✅ **SEO básico**:
  - Tags `<title>` e `<meta name="description">` únicas por página
  - Meta tag `<meta name="keywords">` com termos relevantes por página
  - Meta tag `<meta name="robots" content="index, follow">`
  - Tags semânticas (`<header>`, `<main>`, `<article>`, `<section>`, `<footer>`, `<address>`, `<time>`)
  - Atributos `alt` descritivos em imagens
  - URLs amigáveis e descritivas (`menu.html`, `sobre.html`, `contato.html`)


## 🧠 Desafios Enfrentados

- Reorganizar um projeto originalmente de página única (single page) em 4 páginas HTML separadas, sem duplicar CSS/JS e mantendo a navegação coerente com o novo formato
- Adaptar o `script.js` — que originalmente pressupunha a existência do slider do hero em toda página — para funcionar sem erros nas páginas internas que não possuem essa seção
- Criar um banner de página reutilizável para as páginas internas, garantindo que o conteúdo não ficasse sobreposto pelo cabeçalho fixo do site
- Implementar validação de formulário acessível (mensagens de erro associadas aos campos, sem recarregar a página) sem depender de bibliotecas externas
- Garantir que os seletores CSS baseados em `:nth-child`, usados no grid responsivo do formulário, continuassem funcionando após a inclusão das mensagens de erro no HTML

## 📚 Conceitos Aplicados da Disciplina

- Design responsivo com HTML e CSS
- Arquitetura de site com múltiplas páginas interligadas
- Manipulação do DOM e tratamento de eventos com JavaScript puro
- Validação de formulário no lado do cliente
- Estruturação semântica para SEO e acessibilidade
- Organização modular de arquivos (HTML, CSS e JS separados e reaproveitados entre páginas)

## 🚀 Como Visualizar o Projeto

https://plant-royale-restaurant.vercel.app/
