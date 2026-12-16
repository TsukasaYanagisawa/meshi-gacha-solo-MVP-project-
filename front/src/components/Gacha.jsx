import { useEffect, useState } from "react";
import GachaButton from "./GachaButton";
import GachaResult from "./GachaResult";

function Gacha() {
  // DBから取得したジャンル一覧
  const [genres, setGenres] = useState([]);

  // ユーザーが選択したジャンルID
  // 空文字の場合はジャンル指定なし
  const [selectGenre, setSelectGenre] = useState("");

  // 検索するエリア（初期値はイチバノサンカイ）
  const [area, setArea] = useState("イチバノサンカイ");

  // 取得した店舗一覧
  const [shops, setShops] = useState([]);

  // ガチャで選ばれた店舗
  const [result, setResult] = useState(null);

  // API通信中かどうか
  const [loading, setLoading] = useState(false);

  // エラーメッセージ
  const [error, setError] = useState("");

  // ジャンル一覧取得
  useEffect(() => {
    fetch("/api/genres")
      .then((res) => {
        if (!res.ok) {
          throw new Error("ジャンルの取得に失敗しました");
        }
        return res.json();
      })
      .then((data) => setGenres(data))
      .catch((error) => {
        console.error(error);
        setError(error.message);
      });
  }, []);

  // 店舗検索
  const searchShops = async () => {
    if (!area) {
      setError("エリアを選択してください");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setShops([]);
      setResult(null);

      // APIに検索条件を送信
      const response = await fetch("/api/shops/search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          // 空文字ならジャンル指定なしとして送信
          genreId: selectGenre || null,
          area: area,
        }),
      });

      if (!response.ok) {
        throw new Error("店舗の検索に失敗しました");
      }

      // APIから受け取った店舗一覧
      const data = await response.json();
      setShops(data);

      if (data.length === 0) {
        setError("条件に合うお店がありません");
      }
    } catch (error) {
      console.error(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // 店舗一覧からランダムに1店舗抽選
  const spinGacha = () => {
    // 店舗がない場合は何もしない
    if (shops.length === 0) return;

    // ランダムな番号を作成
    const random = Math.floor(Math.random() * shops.length);

    // 選ばれた店舗を保存
    setResult(shops[random]);
  };

  return (
    <div>
      {/* ジャンル選択 */}
      <div>
        <label htmlFor="genre">ジャンル：</label>

        <select
          id="genre"
          value={selectGenre}
          onChange={(e) => {
            setSelectGenre(e.target.value);
            setShops([]);
            setResult(null);
          }}
        >
          {/* 未選択なら全ジャンル対象 */}
          <option value="">ジャンルを選択</option>

          {/* DBから取得したジャンルを選択肢にする */}
          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>
      </div>

      {/* エリア選択 */}
      <div>
        <label htmlFor="area">エリア：</label>

        <select
          id="area"
          value={area}
          onChange={(event) => {
            setArea(event.target.value);
            setShops([]);
            setResult(null);
          }}
        >
          <option value="イチバノサンカイ">イチバノサンカイ</option>

          <option value="名古屋駅">名古屋駅</option>
        </select>
      </div>

      {/* 店舗検索ボタン */}
      <button onClick={searchShops} disabled={loading}>
        {loading ? "検索中..." : "お店を検索する"}
      </button>

      {/* エラーメッセージ */}
      {error && <p>{error}</p>}

      {/* 検索結果一覧 */}
      <h2>検索結果：{shops.length}件</h2>

      {shops.map((shop) => (
        <div key={shop.placeId}>
          <p>{shop.name}</p>
          <p>{shop.address}</p>
        </div>
      ))}

      {/* ガチャボタン */}
      <GachaButton onSpin={spinGacha} disabled={shops.length === 0} />

      {/* 抽選結果 */}
      <GachaResult result={result} />
    </div>
  );
}

export default Gacha;
