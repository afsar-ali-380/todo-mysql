'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.hasMany(models.Todo, {
        foreignKey: 'user_id',
        as: 'todos'
      });
    }
  }
  User.init({
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    },
    fullname: DataTypes.STRING,
    avatar: DataTypes.STRING,
    refresh_token: DataTypes.TEXT,
    access_token: DataTypes.TEXT,
    user_type: DataTypes.STRING,
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    sequelize,
    modelName: 'User',
    tableName: 'users',     // always good to set table name explicitly
    underscored: true,      // tells Sequelize: use snake_case columns (created_at instead of createdAt)
    timestamps: true        // Sequelize will auto-manage created_at & updated_at
  });
  return User;
};