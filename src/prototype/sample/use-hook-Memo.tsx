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

export const UseHookMemo = () => {
  const [hardNumber, setHardNumber] = useState(1);
  const [easyNumber, setEasyNumber] = useState(1);
  const [number, setNumber] = useState(0);
  const [isKorea, setIsKorea] = useState(true);

  const hardSum = useMemo(() => hardCalculate(hardNumber), [hardNumber]);
  const easySum = easyCalculate(easyNumber);
  // const location = isKorea ? "한국" : "외국";
  const location = useMemo(() => {
    return {
      country: isKorea ? "한국" : "외국",
    };
    // country: isKorea ? "한국" : "외국",
  }, [isKorea]);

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
        value={hardNumber === 0 ? "" : hardNumber}
        onChange={(e) => {
          const next = Number(e.target.value);
          setHardNumber(Number.isNaN(next) ? 0 : next);
        }}
      />
      <span>+ 10000 = {hardSum}</span>
      <h3>쉬운 계산기</h3>
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        value={easyNumber === 0 ? "" : easyNumber}
        onChange={(e) => {
          const next2 = Number(e.target.value);
          setEasyNumber(Number.isNaN(next2) ? 0 : next2);
        }}
      />
      <span>+ 1 = {easySum}</span>
      <h2>하루에 몇끼 먹어요?</h2>
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        value={number === 0 ? "" : number}
        onChange={(e) => setNumber(Number(e.target.value))}
      />
      <hr />
      <h2>어느나라에 있어요?</h2>
      <p>나라 : {location.country}</p>
      <button className="btn" onClick={() => setIsKorea(!isKorea)}>
        비행기 타자
      </button>
    </div>
  );
};
