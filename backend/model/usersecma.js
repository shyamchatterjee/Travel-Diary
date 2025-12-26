let mongoos = require("mongoose");

let usersecma = new mongoos.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
    },
  },
  { timestamps: true }
);

let user = mongoos.model("user", usersecma);
module.exports = user;
