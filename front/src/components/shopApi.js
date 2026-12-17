export async function searchShops(area, keyword) {
  const response = await fetch("/api/shops/search", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      area,
      keyword,
    }),
  });

  if (!response.ok) {
    throw new Error("お店の検索に失敗しました");
  }

  return await response.json();
}
