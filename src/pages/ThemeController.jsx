import { useReducer, useState, useRef, lazy, Suspense } from "react";

const Preview = lazy(() => import("../components/Preview"));
const reducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE":
      return { ...state, theme: state.theme === "light" ? "dark" : "light" };
    case "FONT":
      return { ...state, font: action.value };
    default:
      return state;
  }
};

function ThemeController() {
  const [state, dispatch] = useReducer(reducer, {
    theme: "light",
    font: 16,
  });

  const [changes, setChanges] = useState(0);
  const prevFont = useRef(16);

  const changeFont = (size) => {
    prevFont.current = state.font;
    dispatch({ type: "FONT", value: size });
    setChanges((c) => c + 1);
  };

  return (
    <div>
      <button onClick={() => dispatch({ type: "TOGGLE" })}>
        Toggle Theme
      </button>

      <button onClick={() => changeFont(20)}>Font 20</button>

      <p>Changes: {changes}</p>

      <Suspense fallback={<p>Loading...</p>}>
        <Preview theme={state.theme} font={state.font} />
      </Suspense>
    </div>
  );
}

export default ThemeController;