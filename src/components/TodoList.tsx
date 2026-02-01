type TodoListProps = {
  todos: string[];
}

const TodoList = ({ todos }: TodoListProps) => {
  if(todos.length === 0) {
    return <p>Список пуст</p>
  }
  return (
    <ul>
      {todos.map((todo, index) => (
        <li key={index}>{todo}</li>
      ))}
    </ul>
  )
}

export default TodoList;