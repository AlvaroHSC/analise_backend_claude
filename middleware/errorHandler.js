const errorHandler = (err, req, res, next) => {
  console.error("Erro:", err);

  // Erro de validação do Sequelize
  if (err.name === "SequelizeValidationError") {
    return res.status(400).json({
      error: "Erro de validação",
      details: err.errors.map((e) => ({
        field: e.path,
        message: e.message,
      })),
    });
  }

  // Erro de chave única
  if (err.name === "SequelizeUniqueConstraintError") {
    return res.status(400).json({
      error: "Registro duplicado",
      details: err.errors.map((e) => ({
        field: e.path,
        message: e.message,
      })),
    });
  }

  // Erro de chave estrangeira
  if (err.name === "SequelizeForeignKeyConstraintError") {
    return res.status(400).json({
      error: "Erro de referência",
      message: "Registro relacionado não encontrado",
    });
  }

  // Erro genérico
  res.status(err.status || 500).json({
    error: err.message || "Erro interno do servidor",
  });
};

module.exports = errorHandler;
