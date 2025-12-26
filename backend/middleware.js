const User = require("./model/usersecma");
const { secretKey } = require("./store");

// let cookieparser = require("cookie-parser");
let jwt = require("jsonwebtoken");

let resgistermiddleware = async (req, res, next) => {
  let finddeta = await User.find({ email: req.body.email });
  if (finddeta.length === 0) {
    return next();
  }
  return res.json({ sucsess: false, massage: "Your are allredy register" });
};
let verifyTokenMiddleware = async (req, res, next) => {
  if (!req.cookies.token) {
    return res.json({ ok: false, massage: "you are not login , please login" });
  }

  let user = jwt.verify(req.cookies.token, secretKey);
  let checkuser = await User.findById(user.id);
  if (!checkuser) {
    return res.json({ ok: false, massage: "you are not login , please login" });
  }
  req.user = user;
  return next();
};
module.exports = { resgistermiddleware, verifyTokenMiddleware };
