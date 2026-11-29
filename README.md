# 💰 Controle Financeiro — Dashboard Pessoal

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Recharts](https://img.shields.io/badge/Recharts-22B5BF?style=for-the-badge&logo=chart-dot-js&logoColor=white)
![LocalStorage](https://img.shields.io/badge/Storage-LocalStorage-orange?style=for-the-badge)

Uma aplicação web moderna e intuitiva para gestão de finanças pessoais. Desenvolvida com **React** e **Recharts**, a ferramenta permite registrar despesas, organizá-las por categorias e acompanhar a evolução dos gastos através de gráficos dinâmicos e interativos.

---

## ✨ Funcionalidades

- **Registro de Despesas:** Adição rápida de transações com descrição, valor, data e categoria.
- **Categorização Inteligente:** Organização clara dos gastos para facilitar a identificação de padrões de consumo.
- **Visualização de Dados:** Gráficos interativos construídos com Recharts para análise visual de despesas por categoria e período.
- **Persistência Local:** Armazenamento automático dos dados diretamente no navegador via `localStorage`, garantindo privacidade e acesso imediato sem necessidade de configuração de banco de dados externo.
- **Interface Responsiva:** Layout adaptado para uma boa experiência tanto em desktop quanto em dispositivos móveis.

---

## 🛠️ Tecnologias Utilizadas

- **[React](https://reactjs.org/):** Biblioteca principal para construção da interface de usuário.
- **[Recharts](https://recharts.org/):** Biblioteca de gráficos componíveis para visualização de dados financeiros.
- **Web Storage API (`localStorage`):** Persistência de dados no lado do cliente.
- **GitHub Pages:** Hospedagem estática da aplicação.

---

## 🚀 Como Executar o Projeto

Siga os passos abaixo para rodar a aplicação em seu ambiente local:

### Pré-requisitos

Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

### Instalação e Execução

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/seu-repositorio.git
   ```

2. **Acesse o diretório do projeto:**
   ```bash
   cd seu-repositorio
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

5. Abra o navegador e acesse o endereço indicado no terminal (geralmente `http://localhost:5173`).

---

## 📦 Deploy (GitHub Pages)

Para gerar a versão de produção e publicar a aplicação diretamente no GitHub Pages, execute:

```bash
npm run deploy
```

> **Nota:** Certifique-se de que a propriedade `homepage` no arquivo `package.json` esteja configurada corretamente com a URL do seu repositório antes de realizar o deploy.

---

## 📄 Licença

Este projeto está sob a licença MIT. Sinta-se à vontade para utilizá-lo, modificá-lo e distribuí-lo.