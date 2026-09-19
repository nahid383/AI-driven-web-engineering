interface TaskPropType {
  name: string;
  isDone: boolean;
}

function Task(props: TaskPropType) {
  console.log(props);

  return (
    <>
      <li>Pending: {props.name}</li>
      <li>Done: {props.isDone ? "Yes" : "No"}</li>
    </>
  );
}

export default Task;