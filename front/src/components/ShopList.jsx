import ShopCard from "./ShopCard";

function ShopList({ shops }) {
  return (
    <div>
      <h2>検索結果：{shops.length}件</h2>

      {shops.map((shop) => (
        <ShopCard key={shop.id} shop={shop} />
      ))}
    </div>
  );
}

export default ShopList;
