const { Router } = require("express");
const router = Router();
const controller = require("./../controllers/add-newController");

router.get("/company", controller.addNewCompanyGet);

router.post("/company", controller.addNewCompanyPostArr)

router.get("/game", controller.addNewGameGet);

router.get("/", (req, res) => {
  res.redirect("/add-new/company");
});

module.exports = router;