# 🚀 Guia de Instalação - Minha Biblioteca Pessoal

## ⚙️ Pré-requisitos Necessários

Você precisa instalar o **Node.js** para rodar este projeto React.

### 📥 Passo 1: Instalar Node.js

1. Acesse: **https://nodejs.org/**
2. Clique em **"LTS"** (recomendado - versão mais estável)
3. Execute o instalador (.msi no Windows)
4. Siga o assistente de instalação (aceite os termos padrão)
5. **Reinicie seu computador** após a instalação

### ✅ Passo 2: Verificar Instalação

Abra o PowerShell e execute:

```powershell
node --version
npm --version
```

Você deve receber versões similares a:
```
v18.x.x
9.x.x
```

## 📦 Passo 3: Instalar Dependências do Projeto

No PowerShell, navegue até a pasta do projeto:

```powershell
cd c:\Users\[seu-usuario]\meu-projeto\biblioteca-app
```

Instale as dependências:

```powershell
npm install
```

Isso vai baixar e instalar:
- React 18
- Vite
- Tailwind CSS
- E outras dependências

## 🚀 Passo 4: Iniciar o Projeto

Após a instalação, execute:

```powershell
npm run dev
```

O navegador abrirá automaticamente em:
```
http://localhost:3000
```

## 🎉 Pronto!

Agora você pode:
- ✅ Adicionar livros
- 📤 Registrar empréstimos
- 🔍 Filtrar sua biblioteca
- 💾 Tudo é salvo automaticamente!

## 🛠️ Comandos Úteis

```powershell
# Inicia o servidor de desenvolvimento (com hot reload)
npm run dev

# Compila para produção
npm run build

# Visualiza a versão de produção
npm run preview

# Limpa cache (se tiver problemas)
npm cache clean --force
```

## ❓ Troubleshooting

### "npm: O termo 'npm' não é reconhecido"
- Node.js pode não estar instalado ou não foi detectado
- Tente reiniciar o PowerShell ou o computador

### "Porta 3000 já está em uso"
- Vite usará automaticamente outra porta (3001, 3002, etc)

### "EACCES: permission denied"
- Windows não deve ter esse erro, mas se houver, reinicie como Administrador

## 📞 Precisa de Ajuda?

1. Verifique que Node.js está instalado: `node --version`
2. Verifique que npm está instalado: `npm --version`
3. Delete a pasta `node_modules` e execute `npm install` novamente
4. Acesse: https://nodejs.org/en/docs/ para documentação oficial

---

**Versões Recomendadas:**
- Node.js: 18.x LTS ou superior
- npm: 9.x ou superior

Happy coding! 🚀📚
