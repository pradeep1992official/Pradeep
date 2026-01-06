const express = require("express");
const dbconnect = require("./Config/dbconfig");
const route = require("./Routes/taskRoute");
require("dotenv").config();

const port = process.env.PORT || 5000;

const app = express();
app.use(express.json());

dbconnect();

app.listen(port, () => {
  console.log(`Server is currently running in port : ${PORT}`);
});
