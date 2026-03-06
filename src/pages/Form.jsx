import { useReducer, useRef, useState } from "react";

const reducer = (state, action) => {
  switch (action.type) {
    case "UPDATE":
      return { ...state, [action.field]: action.value };
    case "RESET":
      return { name: "", email: "", password: "" };
    default:
      return state;
  }
};

function Form() {
  const [form, dispatch] = useReducer(reducer, {
    name: "",
    email: "",
    password: "",
  });

  const [count, setCount] = useState(0);

  const emailRef = useRef();
  const passRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    setCount((c) => c + 1);
    dispatch({ type: "RESET" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={form.name}
        onChange={(e) =>
          dispatch({ type: "UPDATE", field: "name", value: e.target.value })
        }
        onKeyDown={(e) => e.key === "Enter" && emailRef.current.focus()}
        placeholder="Name"
      />

      <input
        ref={emailRef}
        value={form.email}
        onChange={(e) =>
          dispatch({ type: "UPDATE", field: "email", value: e.target.value })
        }
        onKeyDown={(e) => e.key === "Enter" && passRef.current.focus()}
        placeholder="Email"
      />

      <input
        ref={passRef}
        type="password"
        value={form.password}
        onChange={(e) =>
          dispatch({ type: "UPDATE", field: "password", value: e.target.value })
        }
        placeholder="Password"
      />

      <button type="submit">Submit</button>

      <p>Submitted {count} times</p>
    </form>
  );
}

export default Form;