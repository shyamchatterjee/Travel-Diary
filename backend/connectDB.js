let mongoos = require("mongoose");

let ConnectDB = () => {
  mongoos
    .connect(
      "mongodb+srv://chatterjeeshyamdyuti_db_user:shyamdyuti@cluster0.cps5igw.mongodb.net/travel-story"
    )
    .then(() => {
      console.log("mongodb connected");
    })
    .catch((err) => {
      console.log(err);
    });
};
module.exports = ConnectDB;
