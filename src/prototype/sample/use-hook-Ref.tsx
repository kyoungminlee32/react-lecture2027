import { useState, useRef } from "react";
import "./_button.scss";

export const UseHookRef = () => {
  // =======================================
  const [count, setCount] = useState(0);
  console.log(`👏렌더링...`);

  const increseCountState = () => {
    setCount(count + 1);
  };
  // =======================================

  const conuntRef = useRef(0);
  // console.log(conuntRef);

  const increseCountRef = () => {
    conuntRef.current = conuntRef.current + 1;
    console.log(`Ref : ${conuntRef.current}`);
  };
  // =======================================
  let countVar = 0;
  const increseCountVar = () => {
    countVar = countVar + 1;
    console.log(`Var : ${countVar}`);
  };
  // =======================================
  const printResults = () => {
    console.log(`Ref : ${conuntRef.current} , Var : ${countVar}`);
  };

  return (
    <div>
      <p>State : {count}</p>
      <p>Ref : {conuntRef.current}</p>
      <p>Var : {countVar}</p>
      <button className="btn" onClick={increseCountState}>
        State 올려
      </button>
      <button className="btn" onClick={increseCountRef}>
        Ref 올려
      </button>
      <button className="btn" onClick={increseCountVar}>
        Var 올려
      </button>
      <button className="btn" onClick={printResults}>
        Ref Var 값 출력
      </button>
    </div>
  );
};
