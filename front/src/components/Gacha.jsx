import { useState } from "react";
import Title from "./Title";
import GenreSelect from "./GenreSelect";
import AreaSelect from "./AreaSelect";
import SearchButton from "./SearchButton";
import GachaButton from "./GachaButton";
import ShopList from "./shopList";
import GachaResult from "./GachaResult";

function Gacha() {
  // ユーザーが選択したジャンル
  const [selectGenre, setSelectGenre] = useState("");

  //ユーザーが選択したジャンル名
  const [genreKeywords, setGenreKeyword] = useState("");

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

  return (
    <div>
      <Title />

      <GenreSelect
        selectGenre={selectGenre}
        onChange={(id, name) => {
          setSelectGenre(id);
          setGenreKeyword(name);
          setShops([]);
          setResult(null);
          setError("");
        }}
      />

      <AreaSelect
        area={area}
        onChange={(value) => {
          setArea(value);
          setShops([]);
          setResult(null);
          setError("");
        }}
      />

      <SearchButton
        area={area}
        keyword={genreKeywords}
        onSearchResult={setShops}
        onLoading={setLoading}
        onError={setError}
        onReset={() => {
          setShops([]);
          setResult(null);
        }}
        loading={loading}
      />

      {error && <p>{error}</p>}

      <ShopList shops={shops} />

      <GachaButton shops={shops} onResult={setResult} />

      <GachaResult result={result} />
    </div>
  );
}

export default Gacha;
