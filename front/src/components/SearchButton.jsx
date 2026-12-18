import { Button } from "@chakra-ui/react";
import { searchShops } from "./shopApi";
import "./Button.css";

function SearchButton({
  area,
  keyword,
  onSearchResult,
  onLoading,
  onError,
  onReset,
  loading,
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

  return (
    <Button className="search-button" onClick={handleSearch} loading={loading}>
      お店を検索する
    </Button>
  );
}

export default SearchButton;
