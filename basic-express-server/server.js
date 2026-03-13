const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

// Root route
app.get("/", (req, res) => {
  res.type("text").send("Hello World");
});

// About route
app.get("/about", (req, res) => {
  res.type("text").send("About page");
});

// Conditional routing for /foo
app.get("/foo", (req, res, next) => {
  const randomChoice = Math.random();

  if (randomChoice > 0.5) {
    res.type("text").send("sometimes this");
  } else {
    next();
  }
});

app.get("/foo", (req, res) => {
  res.type("text").send("and sometimes that");
});

// Regex route
app.get(/^\/user(name)?$/, (req, res) => {
  res.type("text").send("Matched regex route: /user or /username");
});

// Dynamic route
app.get("/user/:username", (req, res) => {
  const { username } = req.params;
  res.type("text").send(`Hello ${username}`);
});

// Query string handling
app.get("/get", (req, res) => {
  console.log("Query Parameters:", req.query);
  res.type("text").send("Query received");
});

// 404 handler
app.use((req, res) => {
  res.status(404).type("text").send("404 - Not Found");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
