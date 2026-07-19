require("dotenv").config();

const JWT_SECRET = process.env.JWT_SECRET;
const PORT = process.env.PORT || 8080;

module.exports = {
  JWT_SECRET,
  PORT,
};
