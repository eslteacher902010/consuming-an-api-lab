const express = require("express");
const bodyParser = require("body-parser");

require("dotenv").config();

const app = express();

// Middleware (must come before routes)
app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static("public"));
// Home page (renders index.ejs)
app.get("/", (req, res) => {
  res.render("index");
});

// Weather POST route
app.post("/weather", async (req, res) => {
  try {
    const zip = req.body.zip;
    const apiKey = process.env.API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?zip=${zip},us&units=imperial&appid=${apiKey}`;

    const response = await fetch(url); // ✅ built-in fetch works in Node 20
    const weatherData = await response.json();

    res.redirect(
      `/weather/show?city=${weatherData.name}&temp=${weatherData.main.temp}&desc=${weatherData.weather[0].description}`
    );
  } catch (error) {
    console.error(error);
    res.send("Error fetching weather data.");
  }
});

// Weather SHOW route
app.get("/weather/show", (req, res) => {
  const { city, temp, desc } = req.query;
  res.render("show", { city, temp, desc });
});

// Start server
app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
