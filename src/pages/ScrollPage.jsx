import { useState, useReducer, useRef, useEffect } from "react";

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [action.payload, ...state].slice(0, 5);
    case "CLEAR":
      return [];
    default:
      return state;
  }
};

function ScrollPage() {
  const [count, setCount] = useState(0);
  const [positions, dispatch] = useReducer(reducer, []);
  const lastCall = useRef(0);
  const prevScroll = useRef(0);

  const handleScroll = () => {
    const now = Date.now();

    if (now - lastCall.current > 1000) {
      lastCall.current = now;

      const pos = window.scrollY;
      prevScroll.current = pos;

      setCount((c) => c + 1);
      dispatch({ type: "ADD", payload: pos });
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={{ height: "2000px" }}>
      <h2>Scroll Count: {count}</h2>

      <button onClick={() => dispatch({ type: "CLEAR" })}>
        Clear Positions
      </button>

      <ul>
        {positions.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </div>
  );
}

export default ScrollPage;