import React from "react";

const GameCard = () => {
  //logic
  const username = "to meen blue";
  const classData = ["game-card"];

  /**
   * 코드 컨벤션
   * my data
   * - camelCase: myData
   * - snake-case: my-data (html)
   * - PascalCase: MyData
   */

  //view
  return (
    <div className={classData}>
      <h2>{username}</h2>
      <p>Lv.257</p>
      <p>플래티넘</p>
    </div>
  );
};

export default GameCard;
