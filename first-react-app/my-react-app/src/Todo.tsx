function Todo(props) {
  console.log(props);
  return (
    <div>
      <h1>{props.task}</h1>
      <h1>Todo List</h1>
      <ul>
        <li>Learn React</li>
        <li>Build a Todo App</li>
        <li>Master TypeScript</li>
      </ul>
    </div>
  );
}

export default Todo;
