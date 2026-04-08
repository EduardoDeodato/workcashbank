# WorkCashBank

Projeto de banco digital criado com **React + Vite**, voltado para demonstração de funcionalidades básicas de contas e transações, com identidade profissional (Azul / Preto / Cinza).

---

## Estrutura do Projeto

- `src/`
  - `components/` → componentes React reutilizáveis (CardConta, CardTransacao, Navbar, Footer)
  - `pages/` → páginas principais (Dashboard)
  - `styles/` → CSS global e específico
  - `services/` → serviços e lógica de backend (mock)
  - `assets/` → imagens e ícones
- `public/` → arquivos estáticos
- `package.json` → dependências e scripts
- `README.md` → documentação do projeto

---

## Scripts principais

| Comando | Função |
|---------|-------|
| `npm install` | Instala dependências do projeto |
| `npm run dev` | Roda servidor de desenvolvimento |
| `npm run build` | Gera versão de produção |

---

## Preview do Dashboard

- Cards de conta mostrando saldo
- Transações recentes listadas
- Layout clean, Azul / Preto / Cinza, profissional
- Modular e pronto para expansão

---

## Comandos Bash úteis

```bash
# Entrar na pasta do projeto
cd /c/workcashbank

# Abrir projeto no VS Code Insiders
code-insiders .

# Rodar o servidor de desenvolvimento
npm run dev

# Instalar dependências
npm install

# Criar novo componente
touch src/components/NomeDoComponente.jsx

# Criar nova página
touch src/pages/NomeDaPagina.jsx

# Criar novo arquivo de estilo
touch src/styles/arquivo.css