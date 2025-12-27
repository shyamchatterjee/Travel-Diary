const User = require("./model/usersecma");

// let cookieparser = require("cookie-parser");
let jwt = require("jsonwebtoken");

let resgistermiddleware = async (req, res, next) => {
  let finddeta = await User.find({ email: req.body.email });
  if (finddeta.length === 0) {
    return next();
  }
  return res.json({ sucsess: false, massage: "Your are allredy register" });
};

const verifyTokenMiddleware = async (req, res, next) => {
  try {
    // 1️⃣ Check token exists
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({
        ok: false,
        massage: "you are not login , please login",
      });
    }

    // 2️⃣ Verify token
    const decoded = jwt.verify(token, process.env.SECRET_KEY);

    // 3️⃣ Check user exists in DB
    const checkuser = await User.findById(decoded.id);
    if (!checkuser) {
      return res.status(401).json({
        ok: false,
        massage: "user not match",
      });
    }

    // 4️⃣ Attach user to request
    req.user = checkuser;
    next();
  } catch (error) {
    return res.status(401).json({
      ok: false,
      massage: "you are not login , please login",
      error: error.message,
    });
  }
};

module.exports = { resgistermiddleware, verifyTokenMiddleware };
