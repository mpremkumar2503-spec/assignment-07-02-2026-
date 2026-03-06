import { useReducer, useRef, useState } from "react";

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];
    case "DELETE":
      return state.filter((_, i) => i !== action.index);
    default:
      return state;
  }
};

function Todo() {
  const [todos, dispatch] = useReducer(reducer, []);
  const [text, setText] = useState("");
  const [count, setCount] = useState(0);

  const inputRef = useRef();

  const addTodo = () => {
    dispatch({ type: "ADD", payload: text });
    setCount((c) => c + 1);
    setText("");
    inputRef.current.focus();
  };

  return (
    <div>
      <input
        ref={inputRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={addTodo}>Add</button>

      <p>Total Todos Added: {count}</p>

      {todos.map((t, i) => (
        <div key={i}>
          {t}
          <button onClick={() => dispatch({ type: "DELETE", index: i })}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Todo;