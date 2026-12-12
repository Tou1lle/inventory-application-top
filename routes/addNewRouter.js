const { Router } = require("express");
const router = Router();
const db = require("./../db/companyQueries");

router.get("/:id", async (req, res) => {
  const formType = req.params.id;
  const title = req.params.id.charAt(0).toUpperCase() + req.params.id.slice(1);
  const devCompanies = await db.getCompanies("dev");
  const pubCompanies =  await db.getCompanies("pub");

  res.render("addNew", {
    formType,
    title,
    devCompanies: devCompanies.companies,
    pubCompanies: pubCompanies.companies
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