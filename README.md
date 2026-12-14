# Frutas e Produtos

Aplicativo didático em React Native com Expo. Inclui botão de mensagem, lista de frutas, catálogo de produtos e confirmação por navegação com parâmetros.

## Requisitos

- Node.js LTS
- Expo Go no celular (opcional, para testar pelo QR code)

## Executar

```bash
npm install
npx expo start
```

Escaneie o QR code com o Expo Go, ou pressione `a` para Android, `i` para iOS (macOS) e `w` para abrir no navegador.

## O que foi implementado

- Botão alterna entre “Mostrar mensagem” e “Ocultar mensagem”, exibindo/escondendo “Bem-vindo ao aplicativo!”.
- Cinco frutas com `id` e `nome` renderizadas por `FlatList`, com `keyExtractor` usando o id.
- Catálogo com cinco produtos (`id`, `nome`, `preco`) em `FlatList`.
- Toque no produto abre a confirmação com os dados enviados como parâmetros. Confirmar e cancelar retornam ao catálogo.

## Publicar no GitHub

Crie um repositório vazio no GitHub e execute dentro desta pasta:

```bash
git init
git add .
git commit -m "Cria app de frutas e produtos"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/frutas-produtos.git
git push -u origin main
```

Depois, copie o link do repositório e cole na atividade do Classroom.
