import { NativeSelect, VStack, Text } from "@chakra-ui/react";
import "./Select.css";

function AreaSelect({ area, setArea }) {
  return (
    <VStack align="stretch" gap={2} width="100%">
      <Text fontWeight="bold">エリア：</Text>

      <NativeSelect.Root size="lg">
        <NativeSelect.Field
          className="area-select"
          id="area"
          value={area}
          onChange={(e) => setArea(e.target.value)}
        >
          <option value="イチバノサンカイ">イチバノサンカイ</option>
          <option value="ミッドランドスクエア">ミッドランドスクエア</option>
        </NativeSelect.Field>
        <NativeSelect.Indicator />
      </NativeSelect.Root>
    </VStack>
  );
}

export default AreaSelect;
