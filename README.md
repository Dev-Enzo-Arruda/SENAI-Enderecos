# 📍 Gerenciador de Endereços ViaCEP

Aplicação web responsiva e intuitiva para consulta automática de CEPs via integração com a API do ViaCEP, permitindo o cadastro de endereços com armazenamento local, exibição organizada em tabela e exportação de dados.

---

## 🚀 Funcionalidades

* **🔍 Consulta Automática de CEP:** Preenchimento automático dos campos de *Rua*, *Bairro*, *Cidade* e *UF* ao digitar o CEP.
* **💾 Persistência com LocalStorage:** Os endereços cadastrados permanecem salvos no navegador, mesmo após atualizar ou fechar a página.
* **📥 Exportação em CSV:** Função para exportar a lista de endereços cadastrados diretamente para um arquivo `.csv`.
* **🎨 UI Moderna e Responsiva:** Layout centralizado e estilizado com tons suaves (*Indigo* e *Slate*), feedback de carregamento animado nos campos e suporte a navegação por teclado.
* **📊 Gerenciamento da Tabela:** Exibição dos dados organizados em colunas com opção para limpar o histórico completo.
* **🛡️ Validação de Dados:** Tratamento para campos obrigatórios e preenchimento automático de hífen (`-`) quando o complemento não for informado.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estruturação semântica da página.
* **CSS3:** Flexbox, Grid Layout, Animações (`@keyframes`), variáveis e estilização moderna.
* **JavaScript (ES6+):** Manipulação da DOM, consumo de API assíncrona (JSONP), manipulação de Blobs/CSV e controle do `localStorage`.
* **API ViaCEP:** WebService gratuito para consulta de Códigos de Endereçamento Postal do Brasil.

---

## 📁 Estrutura do Projeto

```text
.
├── index.html   # Estrutura HTML do formulário, tabela e botões de ação
├── style.css    # Estilização visual, responsividade e layout
└── script.js   # Lógica de integração com a API, validação, CSV e persistência