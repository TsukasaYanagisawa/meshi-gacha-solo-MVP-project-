import { useState } from "react";
import MainScreen from "./MainScreen";
import ResultScreen from "./ResultScreen";

function Gacha() {
  const [currentScreen, setCurrentScreen] = useState("main");
  const [selectGenre, setSelectGenre] = useState("");
  const [genreKeywords, setGenreKeyword] = useState("");
  const [area, setArea] = useState("イチバノサンカイ");
  const [shops, setShops] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  //初回ガチャ
  const handleGacha = (shop) => {
    setResult(shop);
    setCurrentScreen("result");
  };

  //引き直し
  const handleAgain = (shop) => {
    setResult(shop);
  };

  //メインに戻る
  const handleBack = () => {
    setCurrentScreen("main");

    //初期化
    setSelectGenre("");
    setGenreKeyword("");
    setArea("イチバノサンカイ");
    setShops([]);
    setResult(null);
    setError("");
    setLoading(false);
  };

  console.log("Gacha.jsx:", {
    handleAgain: typeof handleAgain,
    shopsLength: shops.length,
  });

  return (
    <div>
      {currentScreen === "main" ? (
        <MainScreen
          selectGenre={selectGenre}
          onGenreChange={(id, name) => {
            setSelectGenre(id);
            setGenreKeyword(name);
            setShops([]);
            setResult(null);
            setError("");
          }}
          area={area}
          onAreaChange={(value) => {
            setArea(value);
            setShops([]);
            setResult(null);
            setError("");
          }}
          shops={shops}
          onSearchResult={setShops}
          loading={loading}
          onLoading={setLoading}
          error={error}
          onError={setError}
          onReset={() => {
            setShops([]);
            setResult(null);
          }}
          onGacha={handleGacha}
          keyword={genreKeywords}
        />
      ) : (
        <ResultScreen
          result={result}
          shops={shops}
          onAgain={handleAgain}
          onBack={handleBack}
        />
      )}
    </div>
  );
}

export default Gacha;

//==========================================
//================１画面仕様==================
//==========================================

// import { useState } from "react";
// import Title from "./Title";
// import GenreSelect from "./GenreSelect";
// import AreaSelect from "./AreaSelect";
// import SearchButton from "./SearchButton";
// import GachaButton from "./GachaButton";
// import ShopList from "./shopList";
// import GachaResult from "./GachaResult";

// function Gacha() {
//   // ユーザーが選択したジャンル
//   const [selectGenre, setSelectGenre] = useState("");

//   //ユーザーが選択したジャンル名
//   const [genreKeywords, setGenreKeyword] = useState("");

//   // 検索するエリア（初期値はイチバノサンカイ）
//   const [area, setArea] = useState("イチバノサンカイ");

//   // 取得した店舗一覧
//   const [shops, setShops] = useState([]);

//   // ガチャで選ばれた店舗
//   const [result, setResult] = useState(null);

//   // API通信中かどうか
//   const [loading, setLoading] = useState(false);

//   // エラーメッセージ
//   const [error, setError] = useState("");

//   return (
//     <div>
//       <Title />

//       <GenreSelect
//         selectGenre={selectGenre}
//         onChange={(id, name) => {
//           setSelectGenre(id);
//           setGenreKeyword(name);
//           setShops([]);
//           setResult(null);
//           setError("");
//         }}
//       />

//       <AreaSelect
//         area={area}
//         onChange={(value) => {
//           setArea(value);
//           setShops([]);
//           setResult(null);
//           setError("");
//         }}
//       />

//       <SearchButton
//         area={area}
//         keyword={genreKeywords}
//         onSearchResult={setShops}
//         onLoading={setLoading}
//         onError={setError}
//         onReset={() => {
//           setShops([]);
//           setResult(null);
//         }}
//         loading={loading}
//       />

//       {error && <p>{error}</p>}

//       <ShopList shops={shops} />

//       <GachaButton shops={shops} onResult={setResult} />

//       <GachaResult result={result} />
//     </div>
//   );
// }

// export default Gacha;
