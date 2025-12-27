require("dotenv").config();

let express = require("express");

let app = express();

const router = require("./router.js");
const cookieParser = require("cookie-parser");
let cors = require("cors");
const ConnectDB = require("./connectDB.js");

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
let PORT = process.env.PORT || "3000";
ConnectDB();
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(router);

app.listen(PORT, () => {
  console.log("server started");
});
