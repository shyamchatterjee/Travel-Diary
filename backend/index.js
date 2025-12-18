let express = require("express");
let app = express();
let store = require("./store.js");
const router = require("./router.js");
const cookieParser = require("cookie-parser");
let cors = require("cors");
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(router);
app.listen(store.PORT, () => {
  console.log("server started");
});
