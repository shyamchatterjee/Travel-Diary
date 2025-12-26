let mongoos = require("mongoose");

let storyscema = new mongoos.Schema({
  title: {
    type: String,
  },
  story: {
    type: String,
  },
  image: {
    type: String,
  },
  user_id: {
    type: mongoos.Schema.Types.ObjectId,
    ref: "user",
  },
  date: {
    type: String,
  },
  isFavourite: {
    type: Boolean,
    default: false,
  },
  visitedlocation: [
    {
      type: String,
    },
  ],
});
let story = mongoos.model("story", storyscema);
module.exports = story;
