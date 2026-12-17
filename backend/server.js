require("dotenv").config();

//APIキー取得
const apiKey = process.env.HOTPEPPER_API_KEY;

if (!apiKey) {
  console.error("API読み込み失敗");
} else {
  console.log("API読み込み成功");
}

const path = require("path");
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

const genreRoutes = require("./src/routes/genreRoutes");
const shopRoutes = require("./src/routes/shopRoutes");

app.use(express.json());
app.use("/api/genres", genreRoutes);
app.use("/api/shops", shopRoutes);
app.use(express.static(path.join(__dirname, "/public")));

app.get("/api", (req, res) => {
  res.send("Hello, World!");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
