# BR:
# 🎖️ Ficha Tática de RPG - Alex Zhukov

Uma ficha de RPG interativa, dinâmica e moderna desenvolvida com temática militar e dossiê tático. O projeto foi estruturado com foco em usabilidade e estética premium, trazendo um sistema de salvamento automático no navegador para manter os dados seguros entre sessões.

## 🚀 Funcionalidades

- **Design Premium e Imersivo:** Temática de inteligência militar/dossiê confidencial com efeito de *glassmorphism*, sobreposições de *scanline* e sistema de partículas flutuantes no fundo.
- **Campos 100% Interativos:** Permite a edição direta dos dados clicando sobre os valores (Atributos, Pontos de Vida, Mana, Nível, Tibares, etc.).
- **Salvamento Automático (Local Storage):** Qualquer alteração feita na ficha é salva instantaneamente no navegador do usuário. Você não perde o progresso se fechar ou recarregar a aba.
- **Gráficos Dinâmicos:** Barras circulares e hexagonais (HP, MP e perícias) que se ajustam via JavaScript.
- **Sistema de Perícias (T20):** Lista de perícias expansível e marcadores customizados de "Treinado" `[+]` ou "Não Treinado" `[ ]`.
- **Totalmente Responsivo:** Layout projetado com CSS Grid e Flexbox que se adapta perfeitamente a computadores, tablets e smartphones. Menu hambúrguer implementado para versão mobile.

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estruturação semântica.
- **CSS3 (Vanilla):** Variáveis CSS, animações avançadas (`@keyframes`), gradientes e manipulação responsiva sem uso de frameworks externos.
- **JavaScript (Vanilla):** 
  - Intersection Observers para animações de *scroll*.
  - Sistema de Partículas gerado via `<canvas>`.
  - Lógica de persistência de dados utilizando a API do `localStorage`.
  - Manipulação do DOM para edição e cálculos da interface.

## ⚙️ Como Executar o Projeto

Como o projeto é feito com tecnologias web nativas, não é necessário instalar dependências ou usar *build tools*. 

1. Faça o clone do repositório:
   ```bash
   git clone https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git
   ```
2. Abra a pasta do projeto.
3. Clique duas vezes no arquivo `index.html` para abri-lo no seu navegador favorito.

---

*Projeto criado como demonstração de habilidades em Front-end (UI/UX, CSS e manipulação de DOM com Vanilla JS).*
---

# 🇺🇸 EN:
# 🎖️ RPG Tactical Sheet - Alex Zhukov

An interactive, dynamic, and modern RPG character sheet developed with a military and tactical dossier theme. The project was structured focusing on usability and premium aesthetics, featuring an automatic browser-saving system to keep data secure between sessions.

## 🚀 Features

- **Premium and Immersive Design:** Military intelligence/confidential dossier theme with *glassmorphism* effect, *scanline* overlays, and a floating particle system in the background.
- **100% Interactive Fields:** Allows direct data editing by clicking on values (Attributes, HP, MP, Level, Currency, etc.).
- **Auto-save (Local Storage):** Any changes made to the sheet are instantly saved in the user's browser. You won't lose your progress if you close or reload the tab.
- **Dynamic Charts:** Circular and hexagonal bars (HP, MP, and skills) that adjust via JavaScript.
- **Skill System:** Expandable skill list with custom "Trained" `[+]` or "Untrained" `[ ]` toggles.
- **Fully Responsive:** Layout designed with CSS Grid and Flexbox that adapts perfectly to desktops, tablets, and smartphones. Hamburger menu implemented for the mobile version.

## 🛠️ Technologies Used

- **HTML5:** Semantic structuring.
- **CSS3 (Vanilla):** CSS Variables, advanced animations (`@keyframes`), gradients, and responsive layouts without external frameworks.
- **JavaScript (Vanilla):** 
  - Intersection Observers for *scroll* animations.
  - Particle System generated via `<canvas>`.
  - Data persistence logic using the `localStorage` API.
  - DOM manipulation for interface editing and calculations.

## ⚙️ How to Run the Project

Since the project is built with native web technologies, there's no need to install dependencies or use *build tools*. 

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/REPO_NAME.git
   ```
2. Open the project folder.
3. Double-click the `index.html` file to open it in your favorite browser.

---

*Project created as a showcase of Front-end skills (UI/UX, CSS, and DOM manipulation with Vanilla JS).*
