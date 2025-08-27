const bcrypt = require("bcrypt");

// Hash a password
const hashPassword = async (password) => {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    return hashedPassword;
}

// Compare password with hashed password
const matchHashedPassword = async (password, hashedPassword) => {
  const isMatch = await bcrypt.compare(password, hashedPassword);
  return isMatch;
  // true or false
};

module.exports = {
    hashPassword,
    matchHashedPassword
};
