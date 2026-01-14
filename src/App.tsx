import TodoList from "./pages/TodoList";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AddTodo from "./pages/AddTodo";
import TodoInfo from "./pages/TodoInfo";
import ErrorBoundary from "./components/ErrorBoundary";
import TestRoute from "./pages/TestRoute";
import NotFoundPage from "./pages/NotFoundPage";
import "./index.css";

function App() {
  return (
    <Router>
      <ErrorBoundary>
        <div className="min-h-screen bg-blue-100 flex items-center justify-center">
          <Routes>
            <Route path="/" element={<TodoList />} />
            <Route path="/add-todo" element={<AddTodo />} />
            <Route path="/todo/:id" element={<TodoInfo />} />
            <Route path="/test-route" element={<TestRoute />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </ErrorBoundary>
    </Router>
  );
}

export default App;
