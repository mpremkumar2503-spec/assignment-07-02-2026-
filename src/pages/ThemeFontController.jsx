import { useReducer, useState, useRef, lazy, Suspense } from "react";

const TextView = lazy(() => import("../components/TextView"));

const reducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE":
      return { ...state, theme: state.theme === "light" ? "dark" : "light" };
    case "FONT":
      return { ...state, font: action.payload };
    default:
      return state;
  }
};

function ThemeFontController() {
  const [state, dispatch] = useReducer(reducer, {
    theme: "light",
    font: 16
  });

  const [count, setCount] = useState(0);
  const prevFont = useRef(16);

  const changeFont = (size) => {
    prevFont.current = state.font;
    dispatch({ type: "FONT", payload: size });
    setCount((c) => c + 1);
  };

  return (
    <div>
      <h2>Theme & Font Controller</h2>

      <button onClick={() => dispatch({ type: "TOGGLE" })}>
        Toggle Theme
      </button>

      <button onClick={() => changeFont(20)}>
        Increase Font
      </button>

      <p>Total Changes: {count}</p>

      <Suspense fallback={<p>Loading...</p>}>
        <TextView theme={state.theme} font={state.font} />
      </Suspense>
    </div>
  );
}

export default ThemeFontController;