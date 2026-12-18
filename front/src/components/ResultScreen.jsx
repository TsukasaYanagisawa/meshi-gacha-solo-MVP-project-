import Title from "./Title";
import GachaResult from "./GachaResult";
import GachaButton from "./GachaButton";
import { Button, VStack } from "@chakra-ui/react";
import "./Button.css";

function ResultScreen({ result, shops, onBack, onAgain }) {
  console.log("ResultScreen:", {
    onAgain: typeof onAgain,
    onBack: typeof onBack,
  });

  return (
    <VStack gap={4}>
      <Title />
      {/* ガチャ結果 */}
      <GachaResult result={result} />
      {/* もう一度抽選 */}
      <GachaButton shops={shops} onResult={onAgain}>
        もう一度ガチャる
      </GachaButton>
      {/* メイン画面に戻る */}
      <Button className="back-button" onClick={onBack}>
        ← メインに戻る
      </Button>
    </VStack>
  );
}

export default ResultScreen;
