import { useEffect, useState } from "react";
import { NativeSelect, VStack, Text } from "@chakra-ui/react";
import "./Select.css";

function GenreSelect({ selectGenre, onChange }) {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [error, setError] = useState("");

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

  const category = categories.find(
    (item) => String(item.id) === selectedCategory,
  );

  const genres = category?.children || [];

  return (
    <VStack align="stretch" gap={3} width="100%">
      {/* カテゴリ選択 */}
      <Text fontWeight="bold">カテゴリ：</Text>

      <NativeSelect.Root size="lg">
        <NativeSelect.Field
          className="genre-select"
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value);
            onChange("", "");
          }}
        >
          <option value="">カテゴリを選択</option>

          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </NativeSelect.Field>
        <NativeSelect.Indicator />
      </NativeSelect.Root>

      {/* ジャンル選択 */}
      <Text fontWeight="bold">ジャンル：</Text>

      <NativeSelect.Root size="lg">
        <NativeSelect.Field
          className="genre-select"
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
        </NativeSelect.Field>
        <NativeSelect.Indicator />
      </NativeSelect.Root>

      {error && <Text color="red.500">{error}</Text>}
    </VStack>
  );
}

export default GenreSelect;
