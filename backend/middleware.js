const { secretKey } = require("./store");
let user = require("./user.json");
// let cookieparser = require("cookie-parser");
let jwt = require("jsonwebtoken");

let resgistermiddleware = (req, res, next) => {
  let finddeta = user.find((element) => {
    if (element.useremail === req.body.email) {
      return element;
    }
  });
  if (!finddeta) {
    return next();
  }
  return res.json({ sucsess: false, massage: "Your are allredy register" });
};
let verifyTokenMiddleware = (req, res, next) => {
  if (!req.cookies.token) {
    return res.json({ ok: false, massage: "you are not login , please login" });
  }

  let user = jwt.verify(req.cookies.token, secretKey);
  if (!user) {
    return res.json({ ok: false, massage: "you are not login , please login" });
  }
  req.user = user;
  return next();
};
module.exports = { resgistermiddleware, verifyTokenMiddleware };
