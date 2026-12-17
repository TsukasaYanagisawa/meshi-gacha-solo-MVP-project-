function ShopCard({ shop }) {
  const photoUrl = shop.photo?.pc?.l;
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${shop.name} ${shop.address}`,
  )}`;

  return (
    <div>
      {photoUrl && <img src={photoUrl} alt={shop.name} />}

      <h3>{shop.name}</h3>
      <p>
        📍住所：
        <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
          {shop.address}
        </a>
      </p>
      <p>現在地から約 {shop.distanceKm} km</p>
      <p>予算：{shop.budget?.average || "未設定"}</p>
    </div>
  );
}

export default ShopCard;
