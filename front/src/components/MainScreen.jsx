import Title from "./Title";
import GenreSelect from "./GenreSelect";
import AreaSelect from "./AreaSelect";
import SearchButton from "./SearchButton";
import GachaButton from "./GachaButton";
import ShopList from "./ShopList";

function MainScreen({
  selectGenre,
  onGenreChange,
  area,
  keyword,
  onAreaChange,
  shops,
  onSearchResult,
  loading,
  onLoading,
  error,
  onError,
  onReset,
  onGacha,
}) {
  return (
    <div>
      <Title />
      {/* カテゴリ、ジャンル */}
      <GenreSelect selectGenre={selectGenre} onChange={onGenreChange} />
      {/* 検索エリア */}
      <AreaSelect area={area} onChange={onAreaChange} />
      {/* 店舗検索 */}
      <SearchButton
        area={area}
        keyword={keyword}
        onSearchResult={onSearchResult}
        onLoading={onLoading}
        onError={onError}
        onReset={onReset}
        loading={loading}
      />
      {/* エラーメッセ */}
      {/* if(error){return <p>{error}</p>;} */}
      {error && <p>{error}</p>}
      {/* 店舗一覧 */}
      <ShopList shops={shops} />
      {/* ガチャボタン */}
      <GachaButton shops={shops} onResult={onGacha} />
    </div>
  );
}

export default MainScreen;
