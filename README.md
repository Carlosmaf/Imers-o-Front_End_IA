# Netflix Clone - Imersão Front-End & IA

Este projeto é um clone da interface da Netflix, desenvolvido para praticar conceitos avançados de Front-End, manipulação de DOM, persistência de dados local e design responsivo.

## 🚀 Funcionalidades

### 1. Seleção de Perfis

- Interface interativa para escolha de usuário.
- Efeitos de hover e animações de escala nos avatares.
- Acessibilidade implementada com tags semânticas (`<figure>`, `<figcaption>`) e atributos `aria-label`.

### 2. Persistência de Dados (LocalStorage)

- **Temas:** O usuário pode alternar entre Modo Claro e Modo Escuro. A preferência é salva no navegador.
- **Perfil Ativo:** Ao clicar em um perfil, o sistema armazena o nome e a imagem selecionada para personalizar a experiência na página de catálogo.

### 3. Catálogo Dinâmico

- Estrutura de sliders (carrosséis) gerada dinamicamente via JavaScript.
- Navbar fixa com efeito de transparência.
- Cards de filmes com efeito de zoom e detalhes expandidos (Modais de informação).

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estruturação semântica.
- **CSS3:**
  - Variáveis CSS (Custom Properties) para gerenciamento de temas.
  - Flexbox e CSS Grid para layouts complexos.
  - Media Queries para total responsividade em dispositivos móveis.
- **JavaScript (ES6+):**
  - Manipulação de eventos.
  - LocalStorage API.
  - Módulos (import/export) para organização de componentes.

## 📁 Estrutura do Projeto

- `/`: Raiz com a tela de login/seleção de perfil.
- `/assets`: Imagens de perfil e recursos estáticos.
- `/catalogo`: Pasta contendo a experiência principal pós-login.
  - `/js`: Lógica do catálogo, componentes de carrossel e dados.
  - `catalogo.html`: Página principal de filmes.
  - `catalogo.css`: Estilização específica da grade de vídeos.

## ⚙️ Processo de Criação

1. **Layout Base:** Criação da estrutura de perfis inspirada na UI original da Netflix, focando em centralização e grid responsivo.
2. **Lógica de Temas:** Implementação de um toggle que altera classes no `body` e troca variáveis de cores globais.
3. **Linkagem e Estado:** Desenvolvimento do script que captura os dados do perfil clicado e os "transporta" para a página de catálogo usando o `localStorage`.
4. **Componentização:** O catálogo foi construído de forma modular, onde cada carrossel de categoria é um componente injetado via JS.
5. **Refinamento de UX:** Adição de estados de foco (`focus-visible`) e transições suaves para melhorar a navegabilidade.

---
*Desenvolvido durante a Imersão Front-End com foco em boas práticas de engenharia de software.*
