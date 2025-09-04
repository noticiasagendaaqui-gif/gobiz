# Instruções de Instalação - Site A1 Engenharia

## Pré-requisitos

- Servidor com suporte a Node.js (versão 18 ou superior)
- cPanel com acesso a aplicações Node.js
- Conta no Neon Database (PostgreSQL) ou banco PostgreSQL configurado

## Passos para Instalação no cPanel

### 1. Upload dos Arquivos

1. Faça o upload de todos os arquivos desta pasta para o diretório raiz do seu domínio no cPanel
2. Extraia os arquivos se necessário

### 2. Configuração do Node.js no cPanel

1. Acesse a seção "Node.js Selector" ou "Setup Node.js App" no cPanel
2. Crie uma nova aplicação Node.js:
   - **Node.js version**: 18.x ou superior
   - **Application root**: /public_html (ou o diretório onde você fez o upload)
   - **Application URL**: seu domínio principal
   - **Application startup file**: index.js

### 3. Instalação das Dependências

1. No terminal da aplicação Node.js (disponível no cPanel), execute:
```bash
npm install
```

### 4. Configuração do Banco de Dados (Opcional)

Se você quiser usar um banco PostgreSQL real:

1. Configure as variáveis de ambiente no cPanel:
   - `DATABASE_URL`: sua string de conexão PostgreSQL
   - `NODE_ENV`: production

### 5. Inicialização da Aplicação

1. No painel da aplicação Node.js, clique em "Start"
2. Verifique se a aplicação está rodando corretamente

### 6. Configuração de Domínio

1. Configure seu domínio para apontar para a aplicação Node.js
2. Verifique se o SSL está configurado

## Estrutura dos Arquivos

```
/
├── index.js              # Servidor backend (Express.js)
├── public/               # Arquivos frontend estáticos
│   ├── index.html        # Página principal
│   └── assets/           # CSS e JavaScript compilados
├── package.json          # Dependências do projeto
└── INSTALACAO.md         # Este arquivo
```

## Funcionalidades

O site inclui:

- ✅ **Consultoria em Segurança e Saúde Ocupacional**
- ✅ **Treinamentos e Capacitação**
- ✅ **Perícia Trabalhista e Previdenciária**
- ✅ **Projetos de Linha de Vida e Proteção Contra Quedas**
- ✅ **Análise de Risco em Máquinas - NR 12 e NBR 12100**
- ✅ **Engenharia Estrutural - Aço e Madeira**
- ✅ Sistema de contato funcional
- ✅ Blog de artigos técnicos
- ✅ Seção de depoimentos de clientes
- ✅ Design responsivo e otimizado

## Suporte

Para suporte técnico, entre em contato com o desenvolvedor responsável pelo projeto.

## Versão

Versão 1.0.0 - Build de produção criada em setembro de 2025