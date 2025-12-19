const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { connectDB, sequelize } = require("../config/database");
const userRoutes = require("./routes/user.routes");

require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use("/api", userRoutes);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  sequelize.sync().then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  });
});
