const express = require('express');
const cors = require('cors');
const { sequelize } = require('./config/database');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rotas
app.use('/api/usuarios', require('./routes/usuarios'));
app.use('/api/enderecos', require('./routes/enderecos'));
app.use('/api/categorias', require('./routes/categorias'));
app.use('/api/produtos', require('./routes/produtos'));
app.use('/api/carrinhos', require('./routes/carrinhos'));
app.use('/api/itens-carrinho', require('./routes/itensCarrinho'));
app.use('/api/pedidos', require('./routes/pedidos'));
app.use('/api/itens-pedido', require('./routes/itensPedido'));
app.use('/api/pagamentos', require('./routes/pagamentos'));
app.use('/api/fornecedores', require('./routes/fornecedores'));
app.use('/api/produtos-fornecedores', require('./routes/produtosFornecedores'));
app.use('/api/avaliacoes', require('./routes/avaliacoes'));

// Rota de teste
app.get('/', (req, res) => {
  res.json({ message: 'API E-commerce funcionando!' });
});

// Middleware de erro (deve ser o último)
app.use(errorHandler);

// Iniciar servidor
const PORT = process.env.PORT || 3000;

sequelize.authenticate()
  .then(() => {
    console.log('✓ Conexão com banco de dados estabelecida com sucesso!');
    return sequelize.sync({ alter: false });
  })
  .then(() => {
    console.log('✓ Modelos sincronizados com o banco de dados!');
    app.listen(PORT, () => {
      console.log(`✓ Servidor rodando na porta ${PORT}`);
    });
  })
  .catch(err => {
    console.error('✗ Erro ao conectar ao banco de dados:', err);
  });