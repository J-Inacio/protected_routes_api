const { JWT_SECRET } = require("../config/environment");
const jwt = require("jsonwebtoken");
const AppError = require("../errors/AppError");
const userModel = require("../models/users-model");
const { validateEmail } = require("../utils/validate-fields");

module.exports = {
  //POST /auth/login
  login: (req, res, next) => {
    try {
      const { email, password } = req.body;

      const user = userModel.findByCredentials(email, password);
      if (!user) {
        throw new AppError("E-mail ou senha incorretos");
      }
      const token = jwt.sign(user, JWT_SECRET, {
        expiresIn: "1h",
      });
      res.status(200).json({
        message: "Login efetuado com sucesso",
        user,
        token: token,
      });
    } catch (error) {
      next(error);
    }
  },

  //POST /auth/register
  register: (req, res, next) => {
    try {
      const { email, username, password } = req.body;
      const newUser = {
        email,
        username,
        password,
      };

      const usersExists = userModel.findByEmail(email);
      if (usersExists) {
        throw new AppError("This email address is already registered.");
      }

      const userCreated = userModel.createUser(newUser);
      res.status(201).json(userCreated);
    } catch (error) {
      next(error);
    }
  },
};
