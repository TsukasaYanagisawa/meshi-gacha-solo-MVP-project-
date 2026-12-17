function AreaSelect({ area, setArea }) {
  return (
    <div>
      <label htmlFor="area">エリア：</label>

      <select id="area" value={area} onChange={(e) => setArea(e.target.value)}>
        <option value="イチバノサンカイ">イチバノサンカイ</option>

        <option value="ミッドランドスクエア">ミッドランドスクエア</option>
      </select>
    </div>
  );
}

export default AreaSelect;
