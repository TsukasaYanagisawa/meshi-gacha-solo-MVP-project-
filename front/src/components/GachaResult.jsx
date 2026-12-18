import { Button } from "@chakra-ui/react";
import "./Button.css";
import "./Result.css";

function GachaResult({ result }) {
  if (!result) return <p>ガチャを回してお店を決めよう！</p>;

  const googleMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${result.name} ${result.address}`)}`;
  const imgUrl = result.photo?.pc?.l || result.logo_image;

  return (
    <div className="gacha-result">
      <h2>🎉 今日のお店は...</h2>

      {imgUrl ? (
        <img className="result-image" src={imgUrl} alt={result.name} />
      ) : (
        <div className="result-no-image">写真がありません</div>
      )}

      <h3>{result.name}</h3>
      <p className="result-address">📍 {result.address}</p>

      <p className="result-distance">🚶 約 {result.distanceKm} km</p>

      <Button
        as="a"
        href={googleMapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="map-button"
      >
        📍 Googleマップで見る
      </Button>
    </div>
  );
}

export default GachaResult;
