
require("dotenv").config();

module.exports = {
  ENVIRONMENT: process.env.ENVIRONMENT || "ochosteve",
  APP_PORT: process.env.APP_PORT || "4000",
  APP_HOST: process.env.APP_HOST,
  // MONGO_URL: "mongodb+srv://avishka1999perera:Avishka@login.ufmfqma.mongodb.net/webProject?retryWrites=true&w=majority",
  MONGO_URL: "mongodb+srv://avishka1999perera_db_user:avi123@workout-buddy.inv2cdb.mongodb.net/",
  JWT_SECRET_KEY: "2733287",
};
