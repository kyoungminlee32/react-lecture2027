import { useId, useEffect, useRef } from "react";

export const UseHookId = () => {
  return (
    <div>
      <MYInput />
      <div className="mt-20"></div>
      <MYInput />
    </div>
  );
};

export const MYInput = () => {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // const ellement = document.querySelector(id);
    const ellement = inputRef.current;
    console.log(ellement);
  }, []);
  return (
    <div>
      {/* <button id="btn" className="btn">
        버튼
      </button> */}
      <div>
        <label htmlFor={id}>이름</label>
        <input id={id} ref={inputRef} type="text" />
      </div>
      {/* <br />
      <label htmlFor={`${id}-age`}>나이</label>
      <input id={`${id}-age`} type="number" /> */}
    </div>
  );
};
