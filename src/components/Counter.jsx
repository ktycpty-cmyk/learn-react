import React, { useEffect, useState } from "react";

// 12/2
const Counter = () => {
  //logic
  //let num = 0;
  const [num, setNum] = useState(0);
  const handleIncrease = () => {
    //num = num + 1;
    //num += 1;
    setNum(num + 1);
    console.log("click!!", num);
  };
  const handledecrease = () => {
    //num = num - 1;
    setNum(num > 0 ? num - 1 : num);
    console.log("debind", num);
  };
  // state는 변수와 함수를 제공
  // useEffect: state의 변경이 일어나면 실행할 로직

  useEffect(() => {
    // num이라는 state의 변경이 일어날 때마다 사용될 로직
    console.log("값이 변경되었습니다.");
  });

  //view
  return (
    <div style={{ textAlign: "center" }}>
      <h1>{num}</h1>
      <div className="button-area">
        <button type="button" onClick={handleIncrease}>
          +
        </button>
        <button type="button" onClick={handledecrease}>
          -
        </button>
      </div>
    </div>
  );
};

export default Counter;
