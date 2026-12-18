import { Button } from "@chakra-ui/react";
import "./Button.css";

function GachaButton({ shops, onResult, children }) {
  const spinGacha = () => {
    if (typeof onResult !== "function") {
      console.error("onResult error");
      return;
    }

    if (!shops || shops.length === 0) return;

    const randomIndex = Math.floor(Math.random() * shops.length);
    onResult(shops[randomIndex]);
  };

  return (
    <Button
      className="gacha-button"
      onClick={spinGacha}
      disabled={!shops || shops.length === 0}
    >
      {children || "🎰 ガチャを回す！"}
    </Button>
  );
}

export default GachaButton;
