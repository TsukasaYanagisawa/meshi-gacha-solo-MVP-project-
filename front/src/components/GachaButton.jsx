function GachaButton({ shops, onResult }) {
  //ガチャを回す
  const spinGacha = () => {
    if (shops.lengrh === 0) return;

    const randomIndex = Math.floor(Math.random() * shops.length);
    onResult(shops[randomIndex]);
  };

  return (
    <button onClick={spinGacha} disabled={shops.length === 0}>
      🎰 ガチャを回す！
    </button>
  );
}

export default GachaButton;
