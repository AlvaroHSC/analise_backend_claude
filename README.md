# API E-commerce - Node.js + Express + Sequelize

API RESTful completa para sistema de e-commerce desenvolvida com Node.js, Express e Sequelize ORM.

## 📋 Requisitos

- Node.js (v14 ou superior)
- MySQL (v5.7 ou superior)
- npm ou yarn

## 🚀 Instalação

1. Clone o repositório ou extraia o arquivo ZIP

2. Instale as dependências:
\`\`\`bash
npm install
\`\`\`

3. Configure o banco de dados:
   - Crie um banco de dados MySQL chamado \`ecommerce\`
   - Execute o script SQL fornecido (\`ecommerce_schema.sql\`)

4. Configure as variáveis de ambiente:
   - Edite o arquivo \`.env\` com suas credenciais do MySQL:
\`\`\`
DB_HOST=localhost
DB_USER=root
DB_PASS=sua_senha
DB_NAME=ecommerce
PORT=3000
\`\`\`

5. Inicie o servidor:
\`\`\`bash
npm run dev
\`\`\`

## 📁 Estrutura do Projeto

\`\`\`
ecommerce-api/
├── config/
│   └── database.js          # Configuração do Sequelize
├── middleware/
│   └── errorHandler.js      # Middleware de tratamento de erros
├── models/                  # Modelos Sequelize
│   ├── Usuario.js
│   ├── Endereco.js
│   ├── Categoria.js
│   ├── Produto.js
│   ├── Carrinho.js
│   ├── ItemCarrinho.js
│   ├── Pedido.js
│   ├── ItemPedido.js
│   ├── Pagamento.js
│   ├── Fornecedor.js
│   ├── ProdutoFornecedor.js
│   └── Avaliacao.js
├── routes/                  # Rotas da API
│   ├── usuarios.js
│   ├── enderecos.js
│   ├── categorias.js
│   ├── produtos.js
│   ├── carrinhos.js
│   ├── itensCarrinho.js
│   ├── pedidos.js
│   ├── itensPedido.js
│   ├── pagamentos.js
│   ├── fornecedores.js
│   ├── produtosFornecedores.js
│   └── avaliacoes.js
├── .env                     # Variáveis de ambiente
├── index.js                 # Arquivo principal
├── package.json
└── README.md
\`\`\`

## \🔌 Endpoints da API

### Usuários
- \`GET /api/usuarios\` - Listar todos
- \`GET /api/usuarios/:id\` - Buscar por ID
- \`POST /api/usuarios\` - Criar novo
- \`PUT /api/usuarios/:id\` - Atualizar
- \`DELETE /api/usuarios/:id\` - Deletar

### Endereços
- \`GET /api/enderecos\`
- \`GET /api/enderecos/:id\`
- \`POST /api/enderecos\`
- \`PUT /api/enderecos/:id\`
- \`DELETE /api/enderecos/:id\`

### Categorias
- \`GET /api/categorias\`
- \`GET /api/categorias/:id\`
- \`POST /api/categorias\`
- \`PUT /api/categorias/:id\`
- \`DELETE /api/categorias/:id\`

### Produtos
- \`GET /api/produtos\`
- \`GET /api/produtos/:id\`
- \`POST /api/produtos\`
- \`PUT /api/produtos/:id\`
- \`DELETE /api/produtos/:id\`

### Carrinhos
- \`GET /api/carrinhos\`
- \`GET /api/carrinhos/:id\`
- \`POST /api/carrinhos\`
- \`PUT /api/carrinhos/:id\`
- \`DELETE /api/carrinhos/:id\`

### Itens do Carrinho
- \`GET /api/itens-carrinho\`
- \`GET /api/itens-carrinho/:id\`
- \`POST /api/itens-carrinho\`
- \`PUT /api/itens-carrinho/:id\`
- \`DELETE /api/itens-carrinho/:id\`

### Pedidos
- \`GET /api/pedidos\`
- \`GET /api/pedidos/:id\`
- \`POST /api/pedidos\`
- \`PUT /api/pedidos/:id\`
- \`DELETE /api/pedidos/:id\`

### Itens do Pedido
- \`GET /api/itens-pedido\`
- \`GET /api/itens-pedido/:id\`
- \`POST /api/itens-pedido\`
- \`PUT /api/itens-pedido/:id\`
- \`DELETE /api/itens-pedido/:id\`

### Pagamentos
- \`GET /api/pagamentos\`
- \`GET /api/pagamentos/:id\`
- \`POST /api/pagamentos\`
- \`PUT /api/pagamentos/:id\`
- \`DELETE /api/pagamentos/:id\`

### Fornecedores
- \`GET /api/fornecedores\`
- \`GET /api/fornecedores/:id\`
- \`POST /api/fornecedores\`
- \`PUT /api/fornecedores/:id\`
- \`DELETE /api/fornecedores/:id\`

### Produtos-Fornecedores
- \`GET /api/produtos-fornecedores\`
- \`POST /api/produtos-fornecedores\`
- \`DELETE /api/produtos-fornecedores/:idProduto/:idFornecedor\`

### Avaliações
- \`GET /api/avaliacoes\`
- \`GET /api/avaliacoes/:id\`
- \`POST /api/avaliacoes\`
- \`PUT /api/avaliacoes/:id\`
- \`DELETE /api/avaliacoes/:id\`

## 📝 Exemplos de Uso

### Criar um usuário
\`\`\`bash
curl -X POST http://localhost:3000/api/usuarios \\
  -H "Content-Type: application/json" \\
  -d '{
    "nome": "João Silva",
    "email": "joao@email.com",
    "senha": "senha123"
  }'
\`\`\`

### Criar um produto
\`\`\`bash
curl -X POST http://localhost:3000/api/produtos \\
  -H "Content-Type: application/json" \\
  -d '{
    "nome": "Notebook Dell",
    "descricao": "Notebook i5 8GB RAM",
    "preco": 2500.00,
    "estoque": 10,
    "id_categoria": 1
  }'
\`\`\`

## 🛠️ Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **Sequelize** - ORM para MySQL
- **MySQL2** - Driver MySQL
- **dotenv** - Gerenciamento de variáveis de ambiente
- **CORS** - Cross-Origin Resource Sharing
- **Nodemon** - Auto-reload em desenvolvimento

## 📄 Licença

ISC

## 👨‍💻 Desenvolvedor

Projeto gerado automaticamente com base no schema SQL fornecido.