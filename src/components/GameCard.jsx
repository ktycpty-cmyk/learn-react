import React from "react";

// 12/2
const GameCard = ({ playerName, level, tierName, tier = "", onDuo }) => {
  //logic

  const classData = `game-card tier-${tier}`;
  const handleClick = () => {
    onDuo(playerName, tierName);
  };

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
      <h2>{playerName}</h2>
      <p>Lv.{level}</p>
      <p>{tierName} 등급</p>
      <button type="button" onClick={handleClick}>
        같이하기
      </button>
    </div>
  );
};

export default GameCard;
