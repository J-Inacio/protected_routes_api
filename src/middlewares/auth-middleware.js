const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config/environment");
const usersController = require("../controllers/users-controller");
const { getAllUsers } = require("../models/users-model");
const AppError = require("../errors/AppError");

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ message: "Authorization header required" });
  }
  const token = authHeader.split(" ")[1];
  const users = getAllUsers();
  console.log(token);
  try {
    const decodedToken = jwt.verify(token, JWT_SECRET);
    const user = users.find((user) => user.username === decodedToken.username);
    if (!user) {
      throw new AppError("Invalid User", 401);
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = authMiddleware;
