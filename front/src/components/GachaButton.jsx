function GachaButton({ onSpin, disabled }) {
  return (
    <button onClick={onSpin} disabled={disabled}>
      🎰 ガチャを回す！
    </button>
  );
}

export default GachaButton;
