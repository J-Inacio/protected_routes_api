const AppError = require("../errors/AppError");

function errorHandler(err, req, res, next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Erro interno do servidor";

  console.error(`[Error] ${err.message}`);

  return res.status(statusCode).json({
    status: "error",
    statusCode: statusCode,
    message: message,
  });
}

module.exports = errorHandler;
