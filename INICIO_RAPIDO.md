# ⚡ Guia de Início Rápido

## 📦 O que foi criado?

Sua estrutura Next.js completa com:
- ✅ **Pastas:** `public/`, `src/app/`, `src/components/`, `src/lib/`, `src/styles/`, `src/types/`
- ✅ **Configuração:** `package.json`, `tsconfig.json`, `next.config.js`, `.env.local`
- ✅ **Páginas:** Home, Dashboard, SIPAT, Calendário, Documentos
- ✅ **Componentes:** Header, Footer, Button
- ✅ **Estilos:** CSS global e tema customizável
- ✅ **Tipos:** TypeScript definitions prontas

## 🚀 Em 3 Passos

### 1. Instalar Dependências
```bash
cd "c:\Users\TI\Documents\Projects\site\alianca-tur-site-completojj"
npm install
```

### 2. Configurar Banco de Dados (Supabase)
Edite `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anonima
SUPABASE_SERVICE_ROLE_KEY=sua-chave-service-role
```

**Ainda não tem Supabase?**
1. Acesse https://supabase.com
2. Crie um projeto novo
3. Copy as chaves em Settings > API

### 3. Rodar
```bash
npm run dev
```

Acesse: **http://localhost:3000** 🎉

## 📂 Estrutura de Pastas

```
src/
├── app/
│   ├── page.tsx              ← Home (site institucional)
│   ├── dashboard/page.tsx    ← Dashboard (área do colaborador)
│   └── ferramentas/
│       ├── treinamento-sipat/page.tsx
│       ├── calendario-corporativo/page.tsx
│       └── documentos-rh/page.tsx
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── Button.tsx
├── lib/
│   └── supabase.ts
├── styles/
│   ├── globals.css
│   └── theme.css
└── types/
    └── index.ts
```

## 🎯 URLs Disponíveis

| URL | Página | Descrição |
|-----|--------|-----------|
| `/` | Home | Site institucional |
| `/dashboard` | Dashboard | Área do colaborador |
| `/ferramentas/treinamento-sipat` | SIPAT | Módulos de treinamento |
| `/ferramentas/calendario-corporativo` | Calendário | Eventos da empresa |
| `/ferramentas/documentos-rh` | Documentos | Acesso a documentos RH |

## 🛠️ Commandos Úteis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar servidor de produção
npm start

# Verificar problemas (linting)
npm run lint
```

## 📝 Próximas Ações

1. **Instalar dependências** → `npm install`
2. **Configurar Supabase** → Editar `.env.local`
3. **Testar localmente** → `npm run dev`
4. **Explorar estrutura** → Abrir pastas em VS Code
5. **Começar a desenvolver!** → Editar componentes e páginas

## 📚 Arquivos Importantes

| Arquivo | Descrição |
|---------|-----------|
| `.env.local` | Variáveis de ambiente (NÃO committar!) |
| `package.json` | Dependências e scripts |
| `tsconfig.json` | Configuração TypeScript |
| `next.config.js` | Configuração Next.js |
| `src/types/index.ts` | Tipos TypeScript reutilizáveis |
| `src/styles/theme.css` | Variáveis de cores e temas |

## 🆘 Problemas Comuns

**Port 3000 em uso?**
```bash
npm run dev -- -p 3001
```

**Erro "Módulo não encontrado"?**
- Verificar se o caminho está correto
- Usar `@/` para imports absolutos (já configurado)

**Supabase não conecta?**
- Verificar `.env.local`
- Confirmar URL e chave
- Testar no Supabase Dashboard

## 💡 Dicas Importantes

✅ Use `'use client'` em componentes interativos  
✅ Mantenha componentes globais em `src/components/`  
✅ Use tipos do `src/types/index.ts`  
✅ Customize cores em `src/styles/theme.css`  
✅ API routes em `src/app/api/`  

## 📞 Estrutura Completa

- Veja **README.md** para documentação completa
- Veja **ESTRUTURA.md** para guia de pastas detalhado
- Veja **package.json** para dependências

---

**Está pronto para começar?** 🚀

Qualquer dúvida, consulte a documentação nos arquivos README.md e ESTRUTURA.md!
