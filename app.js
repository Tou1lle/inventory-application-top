const express = require("express");
const path = require("node:path");
const indexRouter = require("./routes/indexRouter");
const companiesRouter = require("./routes/companiesRouter");
const gamesRouter = require("./routes/gamesRouter");
const addNewRouter = require("./routes/add-newRouter");
const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }))

app.use("/home", indexRouter);
app.use("/companies", companiesRouter)
app.use("/games", gamesRouter);
app.use("/add-new", addNewRouter);
app.get("/", (req, res) => {
  res.redirect("/home");
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`App listening on port ${PORT}`);
});