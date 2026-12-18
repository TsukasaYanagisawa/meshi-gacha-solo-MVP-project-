import "./Shop.css";

function ShopCard({ shop }) {
  const photoUrl = shop.photo?.pc?.l || shop.logo_image;

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${shop.name} ${shop.address}`,
  )}`;

  return (
    <div className="shop-card">
      {photoUrl ? (
        <img className="shop-card-image" src={photoUrl} alt={shop.name} />
      ) : (
        <div className="shop-card-no-image">写真がありません</div>
      )}

      <div className="shop-card-content">
        <h3>{shop.name}</h3>

        <p>📍 {shop.address}</p>

        <p>🚶 約 {shop.distanceKm} km</p>

        <p>💰 予算：{shop.budget?.average || "未設定"}</p>

        <a
          className="shop-card-map"
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Googleマップで見る ↗
        </a>
      </div>
    </div>
  );
}

export default ShopCard;
