let mongoos = require("mongoose");

let ConnectDB = () => {
  mongoos
    .connect(process.env.MONGODB_URL)
    .then(() => {
      console.log("mongodb connected");
    })
    .catch((err) => {
      console.log(err);
    });
};
module.exports = ConnectDB;
