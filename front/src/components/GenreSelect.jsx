import { useEffect, useState } from "react";

function GenreSelect({ selectGenre, onChange }) {
  // カテゴリ一覧
  const [categories, setCategories] = useState([]);

  // 選択中のカテゴリID
  const [selectedCategory, setSelectedCategory] = useState("");

  // エラーメッセージ
  const [error, setError] = useState("");

  // DBからカテゴリ・ジャンル一覧を取得
  useEffect(() => {
    const getCategories = async () => {
      try {
        const response = await fetch("/api/genres");

        if (!response.ok) {
          throw new Error("カテゴリの取得に失敗しました");
        }

        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error(error);
        setError(error.message);
      }
    };

    getCategories();
  }, []);

  // 選択中のカテゴリを取得
  const category = categories.find(
    (item) => String(item.id) === selectedCategory,
  );

  // 選択中のカテゴリに属するジャンル
  const genres = category?.children || [];

  return (
    <div>
      {/* カテゴリ選択 */}
      <label htmlFor="category">カテゴリ：</label>

      <select
        id="category"
        value={selectedCategory}
        onChange={(e) => {
          setSelectedCategory(e.target.value);

          // ジャンルの選択をリセット
          onChange("", "");
        }}
      >
        <option value="">カテゴリを選択</option>

        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>

      {/* ジャンル選択 */}
      <label htmlFor="genre">ジャンル：</label>

      <select
        id="genre"
        value={selectGenre}
        disabled={!selectedCategory}
        onChange={(e) => {
          const selectedId = e.target.value;

          const selectedGenre = genres.find(
            (genre) => String(genre.id) === selectedId,
          );

          onChange(selectedId, selectedGenre?.name || "");
        }}
      >
        <option value="">ジャンルを選択</option>

        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>

      {error && <p>{error}</p>}
    </div>
  );
}

export default GenreSelect;
