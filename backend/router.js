let express = require("express");
let router = express.Router();

let bcrypt = require("bcrypt");

let jwt = require("jsonwebtoken");

const { resgistermiddleware, verifyTokenMiddleware } = require("./middleware");
const { secretKey, date } = require("./store");
const User = require("./model/usersecma");
const story = require("./model/storyscema");

router.post("/register", resgistermiddleware, async (req, res) => {
  try {
    if (!req.body.email || !req.body.password) {
      return res.json({ ok: false, massage: "please fill the form" });
    }
    let password = await bcrypt.hash(req.body.password, 10);
    let user = await User.create({
      email: req.body.email,
      password: password,
    });
    if (user) {
      return res.json({ ok: true, massage: "You are registered!!" });
    }
  } catch (err) {
    return res.status(500).json({ ok: false, massage: "Server eror" });
  }
});

router.post("/login", async (req, res) => {
  try {
    if (!req.body.email || !req.body.password) {
      return res.json({ ok: false, massage: "Plase fill the form" });
    }
    let findelement = await User.findOne({ email: req.body.email });
    if (!findelement) {
      return res.json({ ok: false, massage: "Your email is not match" });
    }
    let checkpassword = await bcrypt.compare(
      req.body.password,
      findelement.password
    );
    if (!checkpassword) {
      return res.json({ ok: false, massage: "Your password is not match" });
    }
    let token = jwt.sign({ id: findelement._id }, secretKey);

    return res
      .cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
        secure: true,
        maxAge: date,
      })
      .json({ ok: true, massage: "Your login sucsessfully" });
  } catch (err) {
    return res.status(500).json({ ok: false, massage: "Server eror" });
  }
});
router.get("/logout", (req, res) => {
  return res
    .clearCookie("token")
    .json({ ok: true, massage: "Logout sucessfully" });
});
router.get("/getuser", verifyTokenMiddleware, async (req, res) => {
  try {
    // console.log(req.user);
    let finduser = await User.findOne({ _id: req.user.id });
    if (!finduser) {
      return res.json({
        ok: false,
        massage: "you are not login , please login",
      });
    }
    return res.json({ ok: true, user: finduser });
  } catch (err) {
    return res.status(500).json({ ok: false, massage: "Server eror" });
  }
});
router.get("/getdeta", verifyTokenMiddleware, async (req, res) => {
  try {
    let filterdeta = await story
      .find({ user_id: req.user.id })
      .populate("user_id");
    return res.json({ ok: true, deta: filterdeta });
  } catch (err) {
    return res.status(500).json({ ok: false, massage: "Server eror" });
  }
});
router.post("/postdeta", verifyTokenMiddleware, async (req, res) => {
  try {
    if (
      !req.body.title ||
      !req.body.story ||
      !req.body.date ||
      !req.body.image ||
      req.body.visitedlocation?.length === 0
    ) {
      return res.json({ ok: false, massage: "please fill the form" });
    }

    let deta = await story.create({
      title: req.body.title,
      story: req.body.story,
      user_id: req.user.id,
      date: req.body.date,
      image: req.body.image,
    });
    deta.visitedlocation.push(...req.body.visitedlocation);
    await deta.save();

    return res.json({ ok: true, massage: "Story post" });
  } catch (err) {
    return res.status(500).json({ ok: false, massage: "Server eror" });
  }
});

router.get("/like/:id", async (req, res) => {
  try {
    let id = req.params.id;
    console.log(id);
    let finddeta = await story.findById(id);
    finddeta.isFavourite = true;
    await finddeta.save();

    return res.json({ ok: true, massage: "Like the story" });
  } catch (err) {
    return res.status(500).json({ ok: false, massage: "Server eror" });
  }
});
router.get("/unlike/:id", async (req, res) => {
  try {
    let id = req.params.id;
    console.log(id);
    let finddeta = await story.findById(id);
    finddeta.isFavourite = false;
    await finddeta.save();

    return res.json({ ok: true, massage: "Unlike the story" });
  } catch (err) {
    return res.status(500).json({ ok: false, massage: "Server eror" });
  }
});
router.get("/delete/:id", verifyTokenMiddleware, async (req, res) => {
  try {
    let id = req.params.id;
    let removedeta = await story.findByIdAndDelete(id);
    if (!removedeta) {
      return res.json({ ok: false, massage: "story not delete" });
    }
    return res.json({ ok: true, massage: "Delete Story" });
  } catch (err) {
    return res.status(500).json({ ok: false, massage: "Server eror" });
  }
});
router.post("/update/:id", verifyTokenMiddleware, async (req, res) => {
  try {
    let id = req.params.id;

    let updatedvalue = await story.findOneAndUpdate({ _id: id }, req.body);
    if (!updatedvalue) {
      return res.json({ ok: false, massage: " Not updated Story" });
    }
    return res.json({ ok: true, massage: "Updated Story" });
  } catch (err) {
    return res.status(500).json({ ok: false, massage: "Server eror" });
  }
});
router.get("/search", verifyTokenMiddleware, async (req, res) => {
  let name = req.query.name;
  let filterdeta = await story.find({ user_id: req.user.id });
  if (!name) {
    return res.json({ ok: true, deta: filterdeta });
  }
  const searchdeta = filterdeta.filter((element) => {
    if (element.title.toLowerCase().includes(name.toLowerCase())) {
      return element;
    }
  });
  if (searchdeta.length === 0) {
    return res.json({ ok: false, massage: "No result" });
  }
  return res.json({ ok: true, deta: searchdeta });
});
module.exports = router;
