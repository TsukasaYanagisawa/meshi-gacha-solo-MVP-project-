import Title from "./Title";
import GachaResult from "./GachaResult";
import GachaButton from "./GachaButton";

function ResultScreen({ result, shops, onBack, onAgain }) {
  console.log("ResultScreen:", {
    onAgain: typeof onAgain,
    onBack: typeof onBack,
  });

  return (
    <div>
      <Title />
      {/* ガチャ結果 */}
      <GachaResult result={result} />
      {/* もう一度抽選 */}
      <GachaButton shops={shops} onResult={onAgain}>
        もう一度ガチャる
      </GachaButton>
      {/* メイン画面に戻る */}
      <button onClick={onBack}>← メインに戻る</button>
    </div>
  );
}

export default ResultScreen;
