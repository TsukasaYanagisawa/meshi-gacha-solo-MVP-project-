const express = require("express");
const router = express.Router();

//検索処理の読み込み
const shopController = require("../controllers/shopController");

//POST
router.post("/search", shopController.searchShops);

//仮設定
// router.get("/", (req, res) => {
//   res.send("shop API is worrrrrrrrrking");
// });

module.exports = router;
