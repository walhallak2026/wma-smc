const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("My Node.js app is running on Hostinger");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});