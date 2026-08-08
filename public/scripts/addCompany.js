import countryList from "./countries.js";

const select = document.querySelector("form[action='/add-new/company'] select#country");

for (const [key, value] of Object.entries(countryList)) {
  const option = document.createElement("option");
  option.textContent = value;
  option.value = key;
  select.appendChild(option);
}