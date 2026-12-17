import { searchShops } from "./shopApi";

function SearchButton({
  area,
  keyword,
  onSearchResult,
  onLoading,
  onError,
  onReset,
}) {
  // APIでお店を検索
  const handleSearch = async () => {
    try {
      onLoading(true);
      onError("");
      onReset();

      console.log("検索キーワード：", keyword);

      // Hot Pepper APIで検索
      const data = await searchShops(area, keyword);

      // 検索結果を親に渡す
      onSearchResult(data);

      if (data.length === 0) {
        onError("条件に合うお店がありませんでした");
      }
    } catch (error) {
      console.error(error);
      onError(error.message);
    } finally {
      onLoading(false);
    }
  };

  return <button onClick={handleSearch}>お店を検索する</button>;
}

export default SearchButton;
