const { nanoid } = require("nanoid");
const { validateEmail } = require("../utils/validate-fields");

const users = [
  {
    userId: "V1StGbbDXdeFiHkYQFxhJ",
    username: "João Victor",
    email: "joao@email.com",
    password: "123456",
    role: "Admin",
  },
];

class UsersModel {
  getAllUsers() {
    const usersInfo = [];
    users.forEach((user) => {
      const userInfo = {
        userId: user.userId,
        username: user.username,
        email: user.email,
        role: user.role,
      };
      usersInfo.push(userInfo);
    });
    return usersInfo;
  }

  findByCredentials(email, password) {
    const foundUser = users.find(
      (user) => user.email === email && user.password === password,
    );
    if (!foundUser) {
      return null;
    }
    const { password: userPassword, ...user } = foundUser;
    return user;
  }

  findByEmail(email) {
    return users.find((user) => email === user.email);
  }

  createUser(userData) {
    const { username, email, password } = userData;
    const emailIsValid = validateEmail(email);
    if (!username || !email || !password) {
      throw new Error("Campos obrigatórios devem ser válidos");
    }

    const newUser = {
      userId: nanoid(),
      username,
      email,
      password,
      role: "Standard",
    };

    users.push(newUser);
    const { password: _, ...userInfo } = newUser;
    return userInfo;
  }
}

module.exports = new UsersModel();
