import { useReducer, useState } from "react";
import "./App.css";

const initialEmployees = [
  { id: 1, name: "John Doe", position: "Software Engineer" },
  { id: 2, name: "Jane Smith", position: "Product Manager" },
  { id: 3, name: "Alice Johnson", position: "UX Designer" },
  { id: 4, name: "Bob Brown", position: "Data Scientist" },
  { id: 5, name: "Charlie Davis", position: "DevOps Engineer" },
  { id: 6, name: "Eve Wilson", position: "QA Engineer" },
  { id: 7, name: "Frank Miller", position: "Business Analyst" },
];

function employeeReducer(state, action) {
  switch (action.type) {
    case "ADD_EMPLOYEE":
      return [
        ...state,
        {
          id: state.length + 1,
          name: action.payload.name,
          position: action.payload.position,
        },
      ];
    case "UPDATE_EMPLOYEE":
      return state.map((employee) =>
        employee.id === action.payload.id
          ? { ...employee, ...action.payload }
          : employee
      );
    case "DELETE_EMPLOYEE":
      return state.filter((employee) => employee.id !== action.payload.id);
    default:
      return state;
  }
}

function App() {
  const [employees, dispatch] = useReducer(employeeReducer, initialEmployees);
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [updateId, setUpdateId] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !position.trim()) {
      alert("Please fill in both name and position.");
      return;
    }

    if (updateId != null) {
      dispatch({
        type: "UPDATE_EMPLOYEE",
        payload: { id: updateId, name, position },
      });
      setUpdateId(null);
    } else {
      dispatch({
        type: "ADD_EMPLOYEE",
        payload: { name, position },
      });
    }
    setName("");
    setPosition("");
  }
  function startEdit(employee) {
    setUpdateId(employee.id);
    setName(employee.name);
    setPosition(employee.position);
  }
  function cancelEdit() {
    setUpdateId(null);
    setName("");
    setPosition("");
  }

  return (
    <div className="container">
      <h1>Employee Management</h1>
      <form className="form-box" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Position"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          {updateId !== null ? "Update" : "Add"} Employee
        </button>
        {updateId && (
          <button type="button" className="btn btn-cancel" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </form>
      {employees.length < 0 ? (
        <p>No employees found. Add one above!</p>
      ) : (
        <ul className="user-list">
          {employees.map((employee) => (
            <li key={employee.id} className="user-card">
              <div className="user-info">
                <strong>{employee.name}</strong>
                <strong>{employee.position}</strong>
              </div>
              <div>
                <button
                  className="btn btn-edit"
                  onClick={() => startEdit(employee)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-delete"
                  onClick={() =>
                    dispatch({
                      type: "DELETE_EMPLOYEE",
                      payload: { id: employee.id },
                    })
                  }
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
