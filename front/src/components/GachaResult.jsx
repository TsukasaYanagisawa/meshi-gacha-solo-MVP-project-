function GachaResult({ result }) {
  if (!result) {
    return <p>ガチャを回してお店を決めよう！</p>;
  }

  return (
    <div>
      <h2>🎉 今日のお店は...</h2>
      <h3>{result.name}</h3>

      <p>住所：{result.address}</p>

      {result.googleMapsUri && (
        <a href={result.googleMapsUri} target="_blank" rel="noopener norefrrer">
          Googleマップで見る
        </a>
      )}
    </div>
  );
}

export default GachaResult;
