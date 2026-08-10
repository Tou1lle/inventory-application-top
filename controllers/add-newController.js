const countries = require("./utils/countries");
const { body, validationResult, matchedData } = require("express-validator");

const validateCompany = [
  body("name").trim()
    .notEmpty().withMessage("Name can not be empty."),
  body("website").trim()
    .optional({ checkFalsy: true })
    .isURL().withMessage("Enter a valid url.")
]

function addNewCompanyGet(req, res) {
  res.render("addCompany", { title: "Add New Company" })
}

const addNewCompanyPostArr = [
  validateCompany,
  addNewCompanyPost
]

function addNewCompanyPost(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).render("addCompany", { 
      title: "Add New Company",
      errors: errors.array()
     })
  }
  const name = req.body.name;
  const info = req.body.info || null;
  const website = req.body.website || null;
  const image = req.body.image || null;
  const year = !!req.body.year ? new Date(req.body.year) : null;
  const country = !!req.body.country ? countries[req.body.country] : null;
  const isDeveloper = !!req.body.developer;
  const isPublisher = !!req.body.publisher;
  res.send({
    name,
    info,
    website,
    image,
    year,
    country,
    isDeveloper,
    isPublisher
  });
}

function addNewGameGet(req, res) {
  res.send("A new game form!");
}

module.exports = {
  addNewCompanyGet,
  addNewGameGet,
  addNewCompanyPostArr
}