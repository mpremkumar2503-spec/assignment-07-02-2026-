import { useState, useRef, useEffect, useReducer, lazy, Suspense } from "react";

const Results = lazy(() => import("./Results"));

const historyReducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [action.payload, ...state];
    case "CLEAR":
      return [];
    default:
      return state;
  }
};

function Search() {
  const inputRef = useRef();
  const [text, setText] = useState("");
  const [searchCount, setSearchCount] = useState(0);
  const [history, dispatch] = useReducer(historyReducer, []);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (text) {
        setSearchCount((c) => c + 1);
        dispatch({ type: "ADD", payload: text });
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [text]);

  return (
    <div>
      <input
        ref={inputRef}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search..."
      />

      <p>Search Count: {searchCount}</p>

      <button onClick={() => dispatch({ type: "CLEAR" })}>
        Clear History
      </button>

      <ul>
        {history.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>

      <Suspense fallback={<p>Loading...</p>}>
        <Results text={text} />
      </Suspense>
    </div>
  );
}

export default Search;