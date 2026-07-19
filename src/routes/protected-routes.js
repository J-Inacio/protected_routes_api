const express = require("express");
const protectedRoutes = express.Router();
const usersController = require("../controllers/users-controller");
const authMiddleware = require("../middlewares/auth-middleware");

protectedRoutes.use(authMiddleware);
protectedRoutes.get("/users", usersController.showUsers);

module.exports = protectedRoutes;
