const AppError = require("../errors/AppError");

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function validateEmail(email) {
  console.log(email);
  const formatedEmail = email.toString().toLowerCase();
  console.log(formatedEmail);
  const emailIsValid = emailRegex.test(formatedEmail);
  if (!emailIsValid) {
    throw new AppError("This e-mail is not valid", 400);
    return null;
  }
}

module.exports = { validateEmail };
