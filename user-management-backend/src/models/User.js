const { DataTypes } = require("sequelize");
const { sequelize } = require("../../config/database"); // tu récupères sequelize ici

const User = sequelize.define("User", {
  firstname: {
    type: DataTypes.STRING,
    allowNull: false
  },
  lastname: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true // validation de format email
    }
  }
});

module.exports = User;

