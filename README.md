# 📚 Minha Biblioteca Pessoal

Sistema de gerenciamento de biblioteca pessoal desenvolvido com React, Vite e Tailwind CSS.

## 🎯 Funcionalidades

- ✅ Cadastro completo de livros (título, autor, gênero, páginas/data)
- 📤 Rastrear empréstimos para amigos
- ✨ Filtrar livros por status (Disponível/Emprestado)
- 💾 Persistência de dados no localStorage
- 🎨 Interface moderna e responsiva
- 📱 Funciona em desktop, tablet e mobile

## 🚀 Como Executar

### Pré-requisitos

- Node.js 18+ ([Baixar aqui](https://nodejs.org/))
- npm (vem com Node.js)

### Instalação

1. Navegue até a pasta do projeto:
```bash
cd biblioteca-app
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

4. Abra seu navegador em `http://localhost:3000`

## 📦 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento com reload automático
- `npm run build` - Compila o projeto para produção
- `npm run preview` - Visualiza a build de produção localmente

## 🛠️ Stack Técnico

- **React 18** - Biblioteca JavaScript para interfaces
- **Vite** - Build tool e dev server ultrarrápido
- **Tailwind CSS** - Framework de CSS utilitário
- **LocalStorage** - Persistência de dados no navegador

## 📝 Como Usar

1. Clique em **"Adicionar Livro"** para registrar um novo livro
2. Preencha as informações (título e autor são obrigatórios)
3. Clique em **"Salvar Livro"**
4. Use os botões de filtro para ver suas coleções
5. Clique em **"Emprestar"** para marcar um livro como emprestado
6. Registre o nome do amigo quando solicitado
7. Clique em **"Devolvido"** quando o livro for devolvido

## 📂 Estrutura do Projeto

```
biblioteca-app/
├── public/
├── src/
│   ├── App.jsx           # Componente principal
│   ├── index.css         # Estilos globais
│   └── main.jsx          # Ponto de entrada
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 📱 Recursos Principais

### Adicionar Livro
- Título (obrigatório)
- Autor (obrigatório)
- Gênero (opcional)
- Páginas/Data (opcional)

### Gerenciar Livros
- Marcar como emprestado
- Registrar para qual amigo foi emprestado
- Marcar como devolvido
- Remover da biblioteca

### Filtros
- Todos os livros
- Disponíveis para leitura
- Emprestados para amigos

## 💾 Armazenamento

Todos os dados são salvos automaticamente no `localStorage` do navegador. Quando você fechar e reabrir o navegador, seus livros estarão lá!

## 🤝 Contribuições

Sinta-se livre para melhorar este projeto!

## 📄 Licença

MIT

---

Feito com ❤️ para ajudar a organizar sua biblioteca pessoal
