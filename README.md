# Catálogo Front

Front-end que consome [CatalogoAPI](https://github.com/vmlof/catalogo-api.git).

## 🚀 Tecnologias Utilizadas

- **React 19**: Versão mais recente.
- **TypeScript**: Tipagem estática em todo o projeto para maior segurança.
- **Vite 7**: Ferramenta de build e dev server de alta performance.
- **Tailwind CSS 4**: Estilização moderna com o novo motor do Tailwind.
- **TanStack Query (React Query) v5**: Gerenciamento de estado assíncrono, cache automático e sincronização de dados.
- **React Hook Form**: Gestão de formulários performática com validações declarativas.
- **React Router 7**: Navegação e roteamento otimizado.
- **Shadcn UI**: Componentes de interface acessíveis e altamente customizáveis.
- **Lucide React**: Biblioteca de ícones consistente.
- **Sonner**: Sistema de notificações (Toasts) moderno e leve.

## 🏗️ Arquitetura e Padrões

O projeto foi estruturado seguindo princípios de separação de responsabilidades:

- **Services (`/services`)**: Camada de infraestrutura que lida exclusivamente com a comunicação HTTP (API).
- **Hooks (`/hooks`)**: Camada de lógica de negócio e sincronização de dados, abstraindo o `useQuery` e `useMutation`.
- **Pages (`/pages`)**: Componentes de alto nível que representam as rotas e compõem a lógica das funcionalidades.
- **Components (`/components`)**:
  - `ui/`: Componentes base (Shadcn) que garantem a consistência visual.
  - Componentes de layout e navegação (Sidebar, ThemeProvider).
- **Lib (`/lib`)**: Funções utilitárias como formatadores de moeda e auxiliares de estilização (`cn`).

## 📋 Pré-requisitos

É **obrigatório** o uso do gerenciador de pacotes **pnpm** para garantir a consistência das dependências.

### Instalação do pnpm

```bash
npm install -g pnpm@latest-10
```

Outros requisitos:

- **Node.js**: v20 ou superior.

## 🔧 Instalação e Execução

1. **Clonar o repositório:**

   ```bash
   git clone https://github.com/vmlof/catalogo-front.git
   cd catalogo-front
   ```

2. **Instalar as dependências:**

   ```bash
   pnpm install
   ```

3. **Configuração da API:**
   A URL base da API está definida em `src/config.ts`. Por padrão, aponta para `http://localhost:5078/api`.

4. **Rodar em modo de desenvolvimento:**
   ```bash
   pnpm dev
   ```

## ✨ Funcionalidades

- **Gestão de Produtos:** Listagem, filtro por categoria, criação com validação de dados e exclusão.
- **Gestão de Categorias:** Cadastro simplificado e listagem para organização dos produtos.
- **Validação de Formulários:** Campos obrigatórios, máscaras de preço em tempo real e feedback de erro instantâneo.
- **Temas:** Suporte completo a Dark Mode e Light Mode.

## 🛠️ Scripts Disponíveis

- `pnpm dev`: Inicia o ambiente de desenvolvimento.
- `pnpm build`: Gera o pacote otimizado para produção.
- `pnpm lint`: Verifica problemas no código.
- `pnpm format`: Formata os arquivos seguindo as regras do Prettier.
- `pnpm typecheck`: Valida a integridade dos tipos TypeScript.
- `pnpm preview`: Testa o build de produção localmente.
