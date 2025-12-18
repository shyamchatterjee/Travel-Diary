let express = require("express");
let router = express.Router();
let user = require("./user.json");
let { v4: uuidv4 } = require("uuid");
let fs = require("fs");
let bcrypt = require("bcrypt");
let deta = require("./deta.json");
let jwt = require("jsonwebtoken");

const { resgistermiddleware, verifyTokenMiddleware } = require("./middleware");
const { secretKey, date } = require("./store");
router.post("/register", resgistermiddleware, async (req, res) => {
  // console.log(req.body);
  if (!req.body.email || !req.body.password) {
    return res.json({ ok: false, massage: "please fill the form" });
  }
  let password = await bcrypt.hash(req.body.password, 10);

  user.push({
    id: uuidv4(),

    useremail: req.body.email,
    userpassword: password,
  });
  fs.writeFile("./user.json", JSON.stringify(user), (data, eror) => {
    if (eror) {
      return res.statusCode(400).json({ ok: false, massage: "Error massage" });
    }

    return res.json({ ok: true, massage: "You are registered!!" });
  });
});

router.post("/login", async (req, res) => {
  if (!req.body.email || !req.body.password) {
    return res.json({ ok: false, massage: "Plase fill the form" });
  }
  let findelement = user.find((element) => {
    if (element.useremail === req.body.email) {
      return element;
    }
  });
  if (!findelement) {
    return res.json({ ok: false, massage: "Your email is not match" });
  }
  let checkpassword = await bcrypt.compare(
    req.body.password,
    findelement.userpassword
  );
  if (!checkpassword) {
    return res.json({ ok: false, massage: "Your password is not match" });
  }
  let token = jwt.sign(findelement, secretKey);

  return res
    .cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: true,
      maxAge: date,
    })
    .json({ ok: true, massage: "Your login sucsessfully" });
});
router.get("/logout", (req, res) => {
  return res
    .clearCookie("token")
    .json({ ok: true, massage: "Logout sucessfully" });
});
router.get("/getuser", verifyTokenMiddleware, (req, res) => {
  let finduser = user.find((element) => {
    if (element.id === req.user.id) {
      return element;
    }
  });
  if (!finduser) {
    return res.json({ ok: false, massage: "you are not login , please login" });
  }
  return res.json({ ok: true, user: finduser });
});
router.get("/getdeta", verifyTokenMiddleware, (req, res) => {
  let filterdeta = deta.filter((element) => {
    if (element.owner === req.user.useremail) {
      return element;
    }
  });
  return res.json({ ok: true, deta: filterdeta });
});
router.post("/postdeta", verifyTokenMiddleware, (req, res) => {
  if (
    !req.body.title ||
    !req.body.story ||
    !req.body.date ||
    !req.body.image ||
    req.body.visitedlocation?.length === 0
  ) {
    return res.json({ ok: false, massage: "please fill the form" });
  }
  console.log(req.body);
  deta.push({
    id: uuidv4(),
    owner: req.user.useremail,
    title: req.body.title,
    date: req.body.date,
    image: req.body.image,
    story: req.body.story,
    visitedlocation: req.body.visitedlocation,
    isFavourite: false,
  });
  fs.writeFile("./deta.json", JSON.stringify(deta), (data, eror) => {
    return res.json({ ok: true, massage: "Story post" });
  });
});

router.get("/like/:id", (req, res) => {
  let id = req.params.id;
  console.log(id);
  let finddeta = deta.find((element) => {
    if (element.id === id) {
      return element;
    }
  });
  finddeta.isFavourite = true;

  fs.writeFile("./deta.json", JSON.stringify(deta), (data, eror) => {
    return res.json({ ok: true, massage: "Like the story" });
  });
});
router.get("/unlike/:id", (req, res) => {
  let id = req.params.id;
  console.log(id);
  let finddeta = deta.find((element) => {
    if (element.id === id) {
      return element;
    }
  });
  finddeta.isFavourite = false;

  fs.writeFile("./deta.json", JSON.stringify(deta), (data, eror) => {
    return res.json({ ok: true, massage: "Unlike the story" });
  });
});
router.get("/delete/:id", verifyTokenMiddleware, (req, res) => {
  let id = req.params.id;
  let removedeta = deta.filter((element) => {
    if (element.id !== id) {
      return element;
    }
  });
  deta = removedeta;
  fs.writeFile("./deta.json", JSON.stringify(deta), (data, eror) => {
    return res.json({ ok: true, massage: "Delete Story" });
  });
});
router.post("/update/:id", verifyTokenMiddleware, (req, res) => {
  let id = req.params.id;

  let updated = false;

  let updatevalue = deta.map((element) => {
    if (element?.id == id) {
      updated = true;
      return {
        ...element,
        title: req.body.title ?? element.title,
        date: req.body.date ?? element.date,
        story: req.body.story ?? element.story,
        image: req.body.image ?? element.image,
        visitedlocation: req.body.visitedlocation ?? element.visitedlocation,
      };
    }
    return element; // ✅ Must return original element
  });

  if (!updated) {
    return res.status(404).json({ ok: false, message: "Story not found" });
  }

  deta = updatevalue;

  fs.writeFile("./deta.json", JSON.stringify(deta), (err) => {
    if (err) {
      return res.status(500).json({ ok: false, message: "Write failed" });
    }
    return res.json({ ok: true, message: "Updated Story" });
  });
});
router.get("/search", verifyTokenMiddleware, (req, res) => {
  let name = req.query.name;
  let filterdeta = deta.filter((element) => {
    if (element.owner === req.user?.useremail) {
      return element;
    }
  });
  if (!name) {
    return res.json({ ok: true, deta: filterdeta });
  }
  let searchdeta = filterdeta.filter((element) => {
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
