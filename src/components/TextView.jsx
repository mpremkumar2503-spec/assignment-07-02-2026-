function TextView({ theme, font }) {
  return (
    <div
      style={{
        background: theme === "dark" ? "#333" : "#eee",
        color: theme === "dark" ? "white" : "black",
        fontSize: font
      }}
    >
      Text View Component
    </div>
  );
}

export default TextView;