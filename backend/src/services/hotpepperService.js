//検索位置の初期設定　＝＞　将来的には現在地取得　or　位置情報手入力
const AREAS = {
  イチバノサンカイ: {
    lat: 35.16976412741173,
    lng: 136.88777551078394,
    range: 2,
  },

  ミッドランドスクエア: {
    lat: 35.17054801031398,
    lng: 136.8847892004215,
    range: 2,
  },
};

//API url
const API_URL = "http://webservice.recruit.co.jp/hotpepper/gourmet/v1/";

//お店検索
async function searchShops({ area, keyword }) {
  //.emvのAPIキー取得
  const apiKey = process.env.HOTPEPPER_API_KEY;

  //APIキーの設定確認
  if (!apiKey) {
    throw new Error("APIキーが設定されていません");
  }

  //選択エリアの座標取得
  const location = AREAS[area];

  //APIに渡す条件
  const params = new URLSearchParams({
    key: apiKey,
    lat: String(location.lat),
    lng: String(location.lng),
    range: String(location.range),
    count: "20",
    format: "json",
  });

  //キーワード設定
  if (keyword) {
    params.set("keyword", keyword);
  }

  //APIにリクエストを送る
  const request = await fetch(`${API_URL}?${params}`);

  //APIから返ってきたJSON取得
  const data = await request.json();

  //お店の一覧
  return data.results.shop || [];
}

// エリアの基準座標を取得
function getAreaLocation(area) {
  return AREAS[area];
}

module.exports = { searchShops, getAreaLocation };
