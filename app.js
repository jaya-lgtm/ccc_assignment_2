const express = require("express");
const userRoutes = require("./routes/userroutes");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const app = express();
app.use(express.json());
dotenv.config();
connectDB();

app.use("/api", userRoutes);

app.listen(3000, () => {
  console.log("sever is runnung on http://localhost:3000");
});
