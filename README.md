# 🚀 Aliança Tur Platform

Plataforma corporativa completa para Aliança Tur com site institucional e área colaborativa.

## 📋 Estrutura do Projeto

```
alianca-tur-platform/
├── public/
│   ├── images/           # Imagens do site e aplicação
│   ├── videos/           # Vídeos
│   │   └── sipat/        # Vídeos de treinamento SIPAT
│   └── logos/            # Logos e branding
├── src/
│   ├── app/
│   │   ├── layout.tsx    # Layout raiz
│   │   ├── page.tsx      # Home (site institucional)
│   │   ├── api/          # API Routes (progresso, certificados, etc)
│   │   ├── dashboard/    # Área do colaborador
│   │   │   ├── page.tsx
│   │   │   ├── layout.tsx
│   │   │   └── components/
│   │   └── ferramentas/  # Ferramentas corporativas
│   │       ├── treinamento-sipat/
│   │       │   ├── page.tsx
│   │       │   ├── components/
│   │       │   └── hooks/
│   │       ├── calendario-corporativo/
│   │       │   └── page.tsx
│   │       └── documentos-rh/
│   │           └── page.tsx
│   ├── components/       # Componentes globais (Header, Footer, Button)
│   ├── lib/              # Utilitários (supabase client, helpers)
│   ├── styles/           # CSS global e temas
│   └── types/            # Tipos TypeScript
├── .env.local            # Variáveis de ambiente
├── next.config.js        # Configuração Next.js
├── package.json
├── tsconfig.json
└── README.md
```

## 🚀 Instalação e Setup

### 1. Instalar Dependências
```bash
npm install
```

### 2. Configurar Variáveis de Ambiente
Edite o arquivo `.env.local` com suas credenciais Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anonima
SUPABASE_SERVICE_ROLE_KEY=sua-chave-service-role
```

### 3. Rodar em Desenvolvimento
```bash
npm run dev
```

Acesse em `http://localhost:3000`

## 📦 Scripts Disponíveis

- `npm run dev` - Iniciar servidor de desenvolvimento
- `npm run build` - Compilar para produção
- `npm start` - Iniciar servidor de produção
- `npm run lint` - Executar linter

## 🎯 Seções Principais

### 1. **Site Institucional** (`/`)
- Home com apresentação da Aliança Tur
- Informações sobre serviços, frota e metodologia
- Formulário de cotação

### 2. **Dashboard** (`/dashboard`)
- Área pessoal do colaborador
- Acesso às ferramentas corporativas
- Visualização de progresso em treinamentos

### 3. **Treinamento SIPAT** (`/ferramentas/treinamento-sipat`)
- Módulos de vídeo com conteúdo de segurança
- Rastreamento de progresso
- Geração de certificados

### 4. **Calendário Corporativo** (`/ferramentas/calendario-corporativo`)
- Visualização de eventos da empresa
- Datas importantes e feriados

### 5. **Documentos RH** (`/ferramentas/documentos-rh`)
- Acesso a documentos corporativos
- Políticas e procedimentos

## 🔑 Funcionalidades Principais

✅ Site institucional responsivo  
✅ Autenticação com Supabase  
✅ Dashboard personalizado por usuário  
✅ Gerenciamento de treinamentos SIPAT  
✅ Rastreamento de progresso  
✅ Emissão de certificados  
✅ Integração com banco de dados  
✅ API Backend  

## 💻 Tecnologias Utilizadas

- **Next.js 14** - Framework React
- **TypeScript** - Tipagem estática
- **Supabase** - Backend e banco de dados
- **Tailwind CSS** (preparado para adicionar)
- **CSS Global** - Estilos customizados

## 📱 Responsividade

O projeto está preparado para funcionar em:
- Desktop (1920px e acima)
- Tablets (768px - 1024px)
- Mobile (até 767px)

## 🔐 Segurança

- Variáveis de ambiente protegidas
- Autenticação via Supabase
- Proteção de rotas (em desenvolvimento)
- Validação de dados no servidor

## 📞 Suporte

Para dúvidas ou sugestões, entre em contato através do formulário de cotação ou:
- Email: faleconosco@aliancatur.com
- Telefone: (79) 3217-8404

## 📄 Licença

© 2025 Aliança Tur. Todos os direitos reservados.
