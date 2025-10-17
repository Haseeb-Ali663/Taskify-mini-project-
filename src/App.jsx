import "./App.css";
import { TaskProvider } from "./context/TaskContext";

function App({ children }) {
  return (
    <Router>
      <TaskProvider>{children}</TaskProvider>
    </Router>
  );
}

export default App;
