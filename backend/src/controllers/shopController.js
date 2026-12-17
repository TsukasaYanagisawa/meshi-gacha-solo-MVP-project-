const hotpepperService = require("../services/hotpepperService");

// 2点間の距離を計算する関数（km）
const distanceKm = (lat1, lng1, lat2, lng2) => {
  // 度数法をラジアンに変換
  const toRad = (degree) => (degree * Math.PI) / 180;

  const R = 6371;

  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

// お店検索処理
const searchShops = async (req, res) => {
  try {
    // フロントから検索条件を受け取る
    const { area, keyword } = req.body;

    if (!area) {
      return res.status(400).json({
        error: "エリアを指定してください",
      });
    }

    // APIを使ってお店を検索
    const shops = await hotpepperService.searchShops({
      area,
      keyword,
    });

    // 基準の座標を取得
    const base = hotpepperService.getAreaLocation(area);

    // 各店舗に基準地点からの距離を追加
    const shopList = shops.map((shop) => {
      const distance = distanceKm(base.lat, base.lng, shop.lat, shop.lng);

      return {
        ...shop,
        distanceKm: Math.round(distance * 100) / 100,
      };
    });

    // 距離が近い順に並べる
    shopList.sort((a, b) => a.distanceKm - b.distanceKm);

    // JSONで返す
    res.json(shopList);
  } catch (error) {
    console.error("==== お店検索エラー ====");
    console.error("お店の検索に失敗しました", error);
    console.error("エラーメッセージ", error.message);
    console.error("スタック", error.stack);

    res.status(500).json({
      error: "お店の検索に失敗しました",
    });
  }
};

module.exports = { searchShops };
