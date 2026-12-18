function GachaResult({ result }) {
  if (!result) {
    return <p>ガチャを回してお店を決めよう！</p>;
  }

  // 店名と住所からGoogleマップのURLを作成
  const googleMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${result.name} ${result.address}`,
  )}`;

  //写真リンク
  const imgUrl = result.photo?.l || result.logo_image;

  return (
    <div>
      <h2>🎉 今日のお店は...</h2>

      {imgUrl ? (
        <img src={imgUrl} alt={result.name} />
      ) : (
        <p>写真が未登録です</p>
      )}

      <h3>{result.name}</h3>

      <p>
        住所：
        <a href={googleMapUrl} target="_blank" rel="noopener noreferrer">
          {result.address}
        </a>
      </p>

      <a href={googleMapUrl} target="_blank" rel="noopener noreferrer">
        Googleマップで見る 📍
      </a>
    </div>
  );
}

export default GachaResult;
