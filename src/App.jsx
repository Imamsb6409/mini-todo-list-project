import { Link } from "react-router";

export default function App(params) {
  return (
    <div className="p-10">
      <h2>1. mini todo list</h2>
      <Link to="/todo">
        <button className="cursor-pointer hover:underline">To the todo app</button>
      </Link>
    </div>
  );
}