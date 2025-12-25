const {Sequelize} = require('sequelize');

// Create a new Sequelize instance
const sequelize = new Sequelize('booking_db', 'root', 'Girish@21', {
  host: 'localhost',
  dialect: 'mysql', // or 'postgres', 'sqlite', 'mariadb', 'mssql'
});

// Test the database connection
(async function testConnection() {
  try { 
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
  }
    catch (error) {
    console.error('Unable to connect to the database:', error);
  }
})();

module.exports = sequelize;

