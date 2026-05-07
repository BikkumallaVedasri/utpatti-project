import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  // TASK STATES
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // USER STATES
  const [users, setUsers] = useState([]);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [selectedUser, setSelectedUser] = useState("");

  // EDIT STATES
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  // BUTTON STYLE
  const buttonStyle = {
    background: '#2563eb',
    color: 'white',
    padding: '8px 14px',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    marginRight: 5,
    marginTop: 5
  };

  useEffect(() => {
    fetchTasks();
    fetchUsers();
  }, []);

  // FETCH TASKS
  const fetchTasks = async () => {
    const res = await axios.get('http://localhost:5000/tasks');
    setTasks(res.data);
  };

  // FETCH USERS
  const fetchUsers = async () => {
    const res = await axios.get('http://localhost:5000/users');
    setUsers(res.data);
  };

  // CREATE USER
  const createUser = async () => {
    if (!userName || !userEmail) {
      alert("Enter user details");
      return;
    }

    await axios.post('http://localhost:5000/users', {
      name: userName,
      email: userEmail
    });

    setUserName("");
    setUserEmail("");
    fetchUsers();
  };

  // CREATE TASK
  const createTask = async () => {
    if (!title) {
      alert("Enter task title");
      return;
    }

    await axios.post('http://localhost:5000/tasks', {
      title,
      description,
      status: "Todo",
      assignedTo: selectedUser
    });

    setTitle("");
    setDescription("");
    setSelectedUser("");
    fetchTasks();
  };

  // UPDATE STATUS
  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/tasks/${id}`, {
      status
    });

    fetchTasks();
  };

  // DELETE TASK
  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/tasks/${id}`);
    fetchTasks();
  };

  // START EDIT
  const startEdit = (task) => {
    setEditingTaskId(task._id);
    setEditTitle(task.title);
    setEditDescription(task.description);
  };

  // SAVE EDIT
  const saveEdit = async (id) => {
    await axios.put(`http://localhost:5000/tasks/${id}`, {
      title: editTitle,
      description: editDescription
    });

    setEditingTaskId(null);
    fetchTasks();
  };

  // RENDER TASKS
  const renderTasks = (status, nextStatus) => (
    tasks
      .filter((t) => t.status === status)
      .map((task) => (
        <div
          key={task._id}
          style={{
            background: 'white',
            padding: 15,
            marginBottom: 15,
            borderRadius: 10,
            boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
          }}
        >
          {editingTaskId === task._id ? (
            <>
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                style={{ padding: 6, width: '100%' }}
              />

              <br /><br />

              <input
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                style={{ padding: 6, width: '100%' }}
              />

              <br /><br />

              <button
                onClick={() => saveEdit(task._id)}
                style={buttonStyle}
              >
                Save
              </button>

              <button
                onClick={() => setEditingTaskId(null)}
                style={{
                  ...buttonStyle,
                  background: '#6b7280'
                }}
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <h3>{task.title}</h3>

              <p>{task.description}</p>

              <p>
                <strong>User:</strong>{" "}
                {task.assignedTo?.name || "Not Assigned"}
              </p>

              {/* HISTORY */}
              <h4>History</h4>

              {task.history &&
                task.history.map((h, index) => (
                  <div
                    key={index}
                    style={{
                      background: '#f1f5f9',
                      padding: 8,
                      marginTop: 5,
                      borderRadius: 6,
                      fontSize: 13
                    }}
                  >
                    <p>
                      {h.status}
                    </p>

                    <p>
                      Time:{" "}
                      {new Date(h.changedAt).toLocaleString()}
                    </p>
                  </div>
                ))}

              <br />

              {nextStatus && (
                <button
                  onClick={() =>
                    updateStatus(task._id, nextStatus)
                  }
                  style={{
                    ...buttonStyle,
                    background: '#f59e0b'
                  }}
                >
                  Move →
                </button>
              )}

              <button
                onClick={() => startEdit(task)}
                style={{
                  ...buttonStyle,
                  background: '#10b981'
                }}
              >
                Edit
              </button>

              <button
                onClick={() => deleteTask(task._id)}
                style={{
                  ...buttonStyle,
                  background: '#ef4444'
                }}
              >
                Delete
              </button>
            </>
          )}
        </div>
      ))
  );

  return (
    <div
      style={{
        padding: 20,
        background: '#f8fafc',
        minHeight: '100vh',
        fontFamily: 'Arial'
      }}
    >
      {/* HEADER */}
      <div
        style={{
          background: '#1e293b',
          color: 'white',
          padding: '15px 30px',
          borderRadius: 10,
          marginBottom: 20,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <h1>Project Management Utility</h1>

        {/* <p>MERN Stack Dashboard</p> */}
      </div>

      {/* USER FORM */}
      <div
        style={{
          background: 'white',
          padding: 20,
          borderRadius: 10,
          marginBottom: 20
        }}
      >
        <h2>Create User</h2>

        <input
          placeholder="Name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          style={{ padding: 8, marginRight: 10 }}
        />

        <input
          placeholder="Email"
          value={userEmail}
          onChange={(e) => setUserEmail(e.target.value)}
          style={{ padding: 8 }}
        />

        <br /><br />

        <button
          onClick={createUser}
          style={buttonStyle}
        >
          Add User
        </button>
      </div>

      {/* TASK FORM */}
      <div
        style={{
          background: 'white',
          padding: 20,
          borderRadius: 10,
          marginBottom: 20
        }}
      >
        <h2>Create Task</h2>

        <input
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: 8, marginRight: 10 }}
        />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ padding: 8, marginRight: 10 }}
        />

        <select
          value={selectedUser}
          onChange={(e) => setSelectedUser(e.target.value)}
          style={{ padding: 8 }}
        >
          <option value="">Select User</option>

          {users.map((user) => (
            <option
              key={user._id}
              value={user._id}
            >
              {user.name}
            </option>
          ))}
        </select>

        <br /><br />

        <button
          onClick={createTask}
          style={buttonStyle}
        >
          Add Task
        </button>
      </div>

      {/* BOARD */}
      <div style={{ display: 'flex', gap: 20 }}>
        {/* TODO */}
        <div
          style={{
            flex: 1,
            background: '#fef3c7',
            padding: 15,
            borderRadius: 10
          }}
        >
          <h2>
            Todo (
            {
              tasks.filter(
                (t) => t.status === "Todo"
              ).length
            }
            )
          </h2>

          {renderTasks(
            "Todo",
            "In Progress"
          )}
        </div>

        {/* IN PROGRESS */}
        <div
          style={{
            flex: 1,
            background: '#dbeafe',
            padding: 15,
            borderRadius: 10
          }}
        >
          <h2>
            In Progress (
            {
              tasks.filter(
                (t) =>
                  t.status === "In Progress"
              ).length
            }
            )
          </h2>

          {renderTasks(
            "In Progress",
            "Done"
          )}
        </div>

        {/* DONE */}
        <div
          style={{
            flex: 1,
            background: '#dcfce7',
            padding: 15,
            borderRadius: 10
          }}
        >
          <h2>
            Done (
            {
              tasks.filter(
                (t) => t.status === "Done"
              ).length
            }
            )
          </h2>

          {renderTasks("Done")}
        </div>
      </div>
    </div>
  );
}

export default App;