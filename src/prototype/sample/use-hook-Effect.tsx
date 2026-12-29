import { useState, useEffect } from "react";
import { Timer } from "./Timer";
import "./_button.scss";

export const UseHookEffect = () => {
  const [count, setCount] = useState(1);
  const [name, setName] = useState("");

  const handleCountUpdate = () => {
    setCount(count + 1);
  };

  const handleInputChange = (e) => {
    setName(e.target.value);
  };

  // // 렌더링 될때마다 매번 실행됨
  // useEffect(() => {
  //   console.log(`렌더링...`);
  // });

  // // 마운팅 + count가 렌더링 될때마다 실행됨
  // useEffect(() => {
  //   console.log(`👏count 변화`);
  // }, [count]);

  // // 마운팅 + name이 렌더링 될때마다 실행됨
  // useEffect(() => {
  //   console.log(`name 변화`);
  // }, [name]);

  // 마운팅처음에만 렌더링
  useEffect(() => {
    console.log(`마운팅처음에만 렌더링`);
  }, []);

  const [showTimer, setShowTimer] = useState(false);

  return (
    <div>
      <button className="btn" onClick={handleCountUpdate}>
        Update
      </button>
      <span>count : {count}</span>
      <div className="mt-20"></div>
      <div>
        <input type="text" value={name} onChange={handleInputChange} />
        <span>name : {name}</span>
      </div>
      <div className="mt-20"></div>
      {showTimer && <Timer />}
      <button className="btn" onClick={() => setShowTimer(!showTimer)}>
        Toggle Timer
      </button>
    </div>
  );
};
