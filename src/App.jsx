import Search from "./pages/Search";
import ScrollPage from "./pages/ScrollPage";
import Form from "./pages/Form";
import ThemeController from "./pages/ThemeController";
import Todo from "./pages/Todo";
import ThemeFontController from "./pages/ThemeFontController";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>React Hooks Assignment</h1>

      <Search />
      <hr />

      <ScrollPage />
      <hr />

      <Form />
      <hr />

      <ThemeController />
      <hr />

      <Todo/>
      <hr />

      <ThemeFontController />
    </div>
  );
}

export default App;