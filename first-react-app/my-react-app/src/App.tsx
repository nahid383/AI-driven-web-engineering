import "./App.css";
// import Todo from "./Todo";
import Task from "./Task";

function App() {

  const players = [
    { name: "Nahid Hasan", age: 25 },
    { name: "John Doe", age: 30 },
    { name: "Jane Smith", age: 28 },
  ];
  return (
    <>
      <h1>My React</h1>

      {
        players.map((player, index) => (
          <div key={index}>
            <h2>{player.name}</h2>
            <p>Age: {player.age}</p>
          </div>
        ))
      }
      {/* <button disabled>Click me</button>

      <Developer name="John" language="JavaScript" />
      <Developer name="Jane" language="Python" /> */}

      {/* <Todo task="Props is working"></Todo>
      <Todo task="Props is working 2nd time"></Todo> */} 
      <Task name="Learn React" isDone={false}></Task>
      <p>Nahid Hasan</p>
    </>
  );
}

// function Developer(props) {
//   console.log(props);

//   return (
//     <div className="developer">
//       <h2>{props.name}</h2>
//       <p>Language: {props.language}</p>
//     </div>
//   );
// }

export default App;
