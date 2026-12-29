import { useEffect, useMemo, useState } from "react";
import "./_input.scss";
import "./_button.scss";

const hardCalculate = (number: number) => {
  console.log("어려운계산");
  for (let i = 0; i < 999999; i++) {}
  return number + 10000;
};

const easyCalculate = (number: number) => {
  console.log("쉬운계산");
  return number + 1;
};

const parseDigits = (value: string) => {
  const onlyDigits = value.replace(/[^0-9]/g, "");
  return onlyDigits === "" ? 0 : Number(onlyDigits);
};

export const UseHookMemo = () => {
  const [hardNumber, setHardNumber] = useState(1);
  const [easyNumber, setEasyNumber] = useState(1);
  const [mealCount, setMealCount] = useState(0);
  const [isKorea, setIsKorea] = useState(true);

  const hardSum = useMemo(() => hardCalculate(hardNumber), [hardNumber]);
  const easySum = easyCalculate(easyNumber);

  const location = useMemo(
    () => ({
      country: isKorea ? "한국" : "외국",
    }),
    [isKorea],
  );

  useEffect(() => {
    console.log("useEffect 호출");
  }, [location]);

  return (
    <div>
      <h3>어려운 계산기</h3>
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        value={hardNumber === 0 ? "" : hardNumber.toLocaleString("ko-KR")}
        onChange={(e) => setHardNumber(parseDigits(e.target.value))}
      />
      <span>+ 10000 = {hardSum}</span>

      <h3>쉬운 계산기</h3>
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        value={easyNumber === 0 ? "" : easyNumber.toLocaleString("ko-KR")}
        onChange={(e) => setEasyNumber(parseDigits(e.target.value))}
      />
      <span>+ 1 = {easySum}</span>

      <h2>하루에 몇끼 먹어요?</h2>
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        value={mealCount === 0 ? "" : mealCount}
        onChange={(e) => setMealCount(parseDigits(e.target.value))}
      />

      <hr />
      <h2>어느나라에 있어요?</h2>
      <p>나라 : {location.country}</p>
      <button
        type="button"
        className="btn"
        onClick={() => setIsKorea((prev) => !prev)}
      >
        비행기 타자
      </button>
    </div>
  );
};
