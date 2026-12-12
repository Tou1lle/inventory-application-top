const { Router } = require("express");
const router = Router();

router.get("/:id", (req, res) => {
  const formType = req.params.id;
  res.render("addNew");
});

router.get("/", (req, res) => {
  res.redirect("/add-new/game");
});

module.exports = router;