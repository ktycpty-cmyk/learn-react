import Counter from "./components/Counter";
import GameCard from "./components/GameCard";
import Greeting from "./components/Greeting";

//  12/2
function App() {

  const handleDuo = (data1, data2) => {
    console.log(`${data1}님 (${data2} 등급) 같이하기 신청을 보냈어요`)
  }

  return (
    <div className="App">
      <GameCard playerName={"가을여우"} level={257} tierName={"다이아몬드"} tier={"diamond"} onDuo={handleDuo}/>
      <GameCard playerName={"to meen blue"} level={184} tierName={"실버"} tier={"silver"} onDuo={handleDuo}/>
      <GameCard playerName={"무능한 일반인"} level={298} tierName={"골드"} tier={"gold"} onDuo={handleDuo}/>
      <GameCard playerName={"역천괴"} level={843} tierName={"challenger"} tier={"challenger"} onDuo={handleDuo}/>
      <Greeting/>
      <Counter/>
    </div>
  );
}

export default App;
