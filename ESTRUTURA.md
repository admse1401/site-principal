# 📂 Guia de Estrutura - Aliança Tur Platform

## ✅ Estrutura Criada

```
alianca-tur-site-completojj/
│
├── 📁 public/
│   ├── 📁 images/              # Armazenar imagens do site
│   ├── 📁 videos/
│   │   └── 📁 sipat/           # Vídeos de treinamento SIPAT (ex: modulo1.mp4)
│   └── 📁 logos/               # Logos e branding da empresa
│
├── 📁 src/
│   ├── 📁 app/
│   │   ├── 📄 layout.tsx       # Layout raiz da aplicação
│   │   ├── 📄 page.tsx         # Home - Site Institucional
│   │   │
│   │   ├── 📁 api/             # API Routes (backend)
│   │   │   └── 📄 .gitkeep     # Criar sub-pastas: /auth, /progress, /certificates
│   │   │
│   │   ├── 📁 dashboard/       # Área do Colaborador
│   │   │   ├── 📄 page.tsx     # Dashboard home + toolbox
│   │   │   ├── 📄 layout.tsx   # Layout com sidebar
│   │   │   └── 📁 components/  # Componentes do dashboard
│   │   │       └── 📄 .gitkeep
│   │   │
│   │   └── 📁 ferramentas/     # Ferramentas corporativas
│   │       ├── 📁 treinamento-sipat/
│   │       │   ├── 📄 page.tsx         # Página principal SIPAT
│   │       │   ├── 📁 components/      # Componentes SIPAT
│   │       │   │   └── 📄 .gitkeep
│   │       │   └── 📁 hooks/           # Custom hooks SIPAT
│   │       │       └── 📄 .gitkeep
│   │       │
│   │       ├── 📁 calendario-corporativo/
│   │       │   └── 📄 page.tsx         # Página calendário
│   │       │
│   │       └── 📁 documentos-rh/
│   │           └── 📄 page.tsx         # Página documentos
│   │
│   ├── 📁 components/          # Componentes globais
│   │   ├── 📄 Header.tsx       # Cabeçalho
│   │   ├── 📄 Footer.tsx       # Rodapé
│   │   └── 📄 Button.tsx       # Botão reutilizável
│   │
│   ├── 📁 lib/                 # Utilitários
│   │   └── 📄 supabase.ts      # Cliente Supabase
│   │
│   ├── 📁 styles/              # Estilos CSS
│   │   ├── 📄 globals.css      # Estilos globais
│   │   └── 📄 theme.css        # Variáveis de tema
│   │
│   └── 📁 types/               # Types TypeScript
│       └── 📄 index.ts         # Tipos da aplicação
│
├── 📄 .env.local               # Variáveis de ambiente (não fazer commit!)
├── 📄 .gitignore               # Arquivos ignorados pelo git
├── 📄 next.config.js           # Configuração Next.js
├── 📄 package.json             # Dependências do projeto
├── 📄 tsconfig.json            # Configuração TypeScript
├── 📄 README.md                # Documentação principal
└── 📄 ESTRUTURA.md             # Este arquivo
```

## 🎯 O Que Fazer Agora

### 1️⃣ Instalar dependências
```bash
cd c:\Users\TI\Documents\Projects\site\alianca-tur-site-completojj
npm install
```

### 2️⃣ Configurar Supabase (`.env.local`)
```
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anonima
SUPABASE_SERVICE_ROLE_KEY=sua-chave-service-role
```

### 3️⃣ Iniciar desenvolvimento
```bash
npm run dev
```

### 4️⃣ Acessar em http://localhost:3000

## 📌 Roteiros por Seção

### 🏠 Home Institucional (`/`)
- **Arquivo:** `src/app/page.tsx`
- **Objetivo:** Apresentar Aliança Tur, serviços, frota, etc
- **Próximos passos:** Integrar HTML/CSS do site existente

### 👤 Dashboard (`/dashboard`)
- **Arquivo:** `src/app/dashboard/page.tsx`
- **Layout:** `src/app/dashboard/layout.tsx`
- **Objetivo:** Área pessoal do colaborador com toolbox de ferramentas
- **Componentes:** Criar em `src/app/dashboard/components/`

### 📚 SIPAT (`/ferramentas/treinamento-sipat`)
- **Arquivo:** `src/app/ferramentas/treinamento-sipat/page.tsx`
- **Objetivo:** Exibir módulos de vídeo com rastreamento de progresso
- **Componentes:** Criar em `treinamento-sipat/components/`
- **Hooks:** Adicionar em `treinamento-sipat/hooks/`
- **Vídeos:** Colocar em `public/videos/sipat/`

### 📅 Calendário (`/ferramentas/calendario-corporativo`)
- **Arquivo:** `src/app/ferramentas/calendario-corporativo/page.tsx`
- **Objetivo:** Visualizar eventos da empresa

### 📄 Documentos RH (`/ferramentas/documentos-rh`)
- **Arquivo:** `src/app/ferramentas/documentos-rh/page.tsx`
- **Objetivo:** Acessar documentos corporativos

## 🔌 API Routes

Criar em `src/app/api/`:
- `/auth/` - Autenticação
- `/progress/` - Salvar progresso dos treinamentos
- `/certificates/` - Gerar e baixar certificados
- `/events/` - Eventos corporativos
- `/documents/` - Documentos RH

Exemplo:
```
src/app/api/progress/route.ts
src/app/api/certificates/route.ts
```

## 🎨 Customização

### Cores e Tema
Edite `src/styles/theme.css` para alterar:
- Cores primárias/secundárias
- Tipografia
- Espaçamentos
- Sombras

### Estilos Globais
Edite `src/styles/globals.css` para:
- Estilos de componentes
- Layout
- Responsividade

## 🚀 Próximos Passos Sugeridos

1. ✅ **Instalar dependências** → `npm install`
2. ✅ **Configurar Supabase** → Adicionar credenciais em `.env.local`
3. ✅ **Rodar servidor dev** → `npm run dev`
4. 📝 **Migrar conteúdo do site atual** → HTML/CSS para componentes React
5. 🗄️ **Criar tabelas no Supabase** → Users, TrainingModules, Progress
6. 🔐 **Implementar autenticação** → Login/Logout
7. 📊 **Desenvolver progressivamente** → Começar pelo SIPAT
8. 🎁 **Adicionar certificados** → PDF generation

## 📚 Tipos TypeScript Disponíveis

Em `src/types/index.ts`:
- `User` - Usuário da plataforma
- `TrainingModule` - Módulo de treinamento
- `TrainingProgress` - Progresso do usuário
- `Certificate` - Certificados
- `CorporateEvent` - Eventos
- `Document` - Documentos RH
- `ApiResponse<T>` - Respostas da API

## ⚙️ Configuração do Ambiente

### Variáveis Necessárias em `.env.local`:
```
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# API
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## 💡 Dicas

- Use `'use client'` no topo de componentes interativos
- Components reutilizáveis em `src/components/`
- Tipos em `src/types/index.ts`
- Utilitários em `src/lib/`
- Estilos globais em `src/styles/`

## 🆘 Troubleshooting

**Porta 3000 em uso?**
```bash
npm run dev -- -p 3001
```

**Erro de importação @/?**
Verificar `tsconfig.json` - já está configurado com `"@/*": ["./src/*"]`

**Supabase não conecta?**
- Verificar `.env.local`
- Testar URL e chave no Supabase Dashboard
- Verificar CORS settings

---

**Pronto para começar! 🚀**
