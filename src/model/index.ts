import { DataTypes, Sequelize } from "sequelize";
// import sequelize from ";

const sequelize = new Sequelize({
    dialect: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: 'root',
    database: 'sumit',
    logging: false,
  });
const db: any = {};
async function connectToDatabase() {
  try {
    await sequelize.authenticate();
 

    db.Sequelize=Sequelize;
    db.sequelize=sequelize;

    // Define all models first, then sync once
    db.User = require("./user")(sequelize, DataTypes);
    db.contact = require("./contacts")(sequelize, DataTypes);
    await db.sequelize.sync({alter: true  });

    console.log('SQL Connection has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
}

export default connectToDatabase;
export { sequelize, db };