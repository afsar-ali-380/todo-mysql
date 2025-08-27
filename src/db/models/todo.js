'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Todo extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      this.belongsTo(models.User, {
        foreignKey: 'user_id',
        as: 'user'
      });
    }
  }
  Todo.init({
    title: DataTypes.STRING,
    completed: DataTypes.BOOLEAN,
    user_id: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Todo',
    tableName: 'todos',      // always good to set table name explicitly
    underscored: true,       // tells Sequelize: use snake_case columns (created_at instead of createdAt)
    timestamps: true         // Sequelize will auto-manage created_at & updated_at
  });
  return Todo;
};