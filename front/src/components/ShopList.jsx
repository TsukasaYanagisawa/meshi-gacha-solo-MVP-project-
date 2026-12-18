import ShopCard from "./ShopCard";
import "./Shop.css";

function ShopList({ shops }) {
  return (
    <div className="shop-list-container">
      <h2 className="shop-list-title">検索結果：{shops.length}件</h2>

      <div className="shop-list">
        {shops.map((shop) => (
          <ShopCard key={shop.id} shop={shop} />
        ))}
      </div>
    </div>
  );
}

export default ShopList;
