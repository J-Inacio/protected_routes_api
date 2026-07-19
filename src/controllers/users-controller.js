const AppError = require("../errors/AppError");
const { getAllUsers } = require("../models/users-model");

module.exports = {
  showUsers: (req, res, next) => {
    try {
      const users = getAllUsers();
      res.status(200).json(users);
    } catch (error) {
      next(error);
    }
  },
};
