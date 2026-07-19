const express = require("express");
const authRoutes = require("./routes/auth-routes");
const protectedRoutes = require("./routes/protected-routes");
const errorHandler = require("./middlewares/error-handler");
const { PORT } = require("./config/environment");
const authMiddleware = require("./middlewares/auth-middleware");

const app = express();
app.use(express.json());
app.use("/auth", authRoutes);
app.use(protectedRoutes);
app.use(errorHandler);
app.listen(PORT, () =>
  console.log(
    `Servidor rodando na porta ${PORT}, se quiser abrir no navegador: http://localhost:${PORT}/`,
  ),
);
