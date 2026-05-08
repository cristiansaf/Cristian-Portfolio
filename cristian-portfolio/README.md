# 🚀 Cristian — Portfólio Pessoal

Portfólio profissional desenvolvido com React, TailwindCSS e Framer Motion.

## ✨ Tecnologias

- **React 18** — Biblioteca de UI
- **Vite** — Build tool ultrarrápida
- **TailwindCSS** — Estilização utilitária
- **Framer Motion** — Animações fluidas

## 📁 Estrutura do Projeto

```
cristian-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Navbar transparente com glassmorphism
│   │   ├── Footer.jsx        # Rodapé
│   │   ├── Divider.jsx       # Divisor de seções
│   │   └── SectionLabel.jsx  # Label de seção reutilizável
│   ├── sections/
│   │   ├── Hero.jsx          # Hero section com animações
│   │   ├── About.jsx         # Sobre mim com stats
│   │   ├── Tech.jsx          # Cards de tecnologias
│   │   ├── Projects.jsx      # Grid de projetos
│   │   ├── Timeline.jsx      # Jornada acadêmica/profissional
│   │   └── Contact.jsx       # Seção de contato
│   ├── App.jsx               # Componente raiz
│   ├── main.jsx              # Entry point
│   └── index.css             # Estilos globais + Tailwind
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## 🛠️ Como rodar

### 1. Instale as dependências

```bash
npm install
```

### 2. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

Acesse: **http://localhost:5173**

### 3. Build para produção

```bash
npm run build
```

## ✏️ Personalizações

### Dados pessoais
Edite os arquivos em `src/sections/` para atualizar:

- **Hero.jsx** — Nome, subtítulo, links do GitHub/LinkedIn
- **About.jsx** — Texto sobre você, stats
- **Tech.jsx** — Tecnologias que você domina
- **Projects.jsx** — Seus projetos reais (nome, descrição, links)
- **Timeline.jsx** — Sua jornada acadêmica e profissional
- **Contact.jsx** — Email, LinkedIn, GitHub

### Links importantes para atualizar
Busque por `https://github.com` e `https://linkedin.com` e substitua pelos seus links reais.

### Cores
Edite as variáveis CSS em `src/index.css` ou `tailwind.config.js`.

## 🚀 Deploy

### Vercel (recomendado)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Arraste a pasta /dist para o Netlify
```

---

Desenvolvido com ❤️ por **Cristian** · Engenharia de Software @ FIAP
