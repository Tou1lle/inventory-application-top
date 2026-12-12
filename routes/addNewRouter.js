const { Router } = require("express");
const router = Router();

router.get("/:id", (req, res) => {
  const formType = req.params.id;
  res.render("addNew", {
    formType,
  });
});

router.get("/", (req, res) => {
  res.redirect("/add-new/game");
});

router.post("/game", (req, res) => {
  res.send("POSTED a new game");
});

router.post("/company", (req, res) => {
  res.send("POSTED a new company");
});

module.exports = router;