import { useEffect, useState, useCallback } from "react";
import { Box } from "./components/Box";
import "./_input.scss";
import "./_button.scss";

export const UseHookCallback = () => {
  const [number, setNumber] = useState(0);
  const [toggle, setToggle] = useState(true);

  const someFunction = useCallback(() => {
    console.log(`someFunc: number : ${number}`);
    return;
  }, [number]);
  useEffect(() => {
    console.log(`someFunction이 변경되었습니다.`);
  }, [someFunction]);

  const [size, setSize] = useState(100);
  const [isDark, setIsDark] = useState(false);
  // const ParentcreateBoxStyle = () => {
  //   return {
  //     backgroundColor: "pink",
  //     width: `${size}px`,
  //     height: `${size}px`,
  //   };
  // };

  // true버튼눌렀을때 영향받으면 useCallback으로 감싸준다.
  const ParentcreateBoxStyle = useCallback(() => {
    return {
      backgroundColor: "pink",
      width: `${size}px`,
      height: `${size}px`,
    };
  }, [size]);

  return (
    <div
      style={{
        background: isDark ? "black" : "white",
      }}
    >
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(Number(e.target.value))}
      />
      <button className="btn" onClick={someFunction}>
        Call someFunc
      </button>
      <button className="btn" onClick={() => setToggle(!toggle)}>
        {toggle.toString()}
      </button>
      <div>
        <input
          type="number"
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
        />
        {/* <p>{`width : ${size}`}</p> */}
        {/* <p>{`height : ${size}`}</p> */}
        <button className="btn" onClick={() => setIsDark(!isDark)}>
          Change Theme
        </button>
        <Box createBoxStyle={ParentcreateBoxStyle} />
      </div>
    </div>
  );
};
