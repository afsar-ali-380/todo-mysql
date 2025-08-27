'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('todos', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      title: {
        type: Sequelize.STRING
      },
      completed: {
        type: Sequelize.BOOLEAN
      },
      user_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'users',   // matches the target table name in DB
          key: 'id'
        },
        onUpdate: 'CASCADE',      // If the value of the referenced column (users.id) changes, the DB will automatically update the foreign key (todos.user_id) to match.
        onDelete: 'SET NULL'      // If the parent row is deleted, the child’s foreign key is set to NULL.
      },
      created_at: {               // snake_case here
        allowNull: false,
        type: Sequelize.DATE
      },
      updated_at: {               // snake_case here
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('todos');
  }
};