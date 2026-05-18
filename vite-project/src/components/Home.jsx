import React, { useState, useEffect } from "react";

function Home() {
  const [inputTask, setInputTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await fetch("http://localhost:3000/get");
      const data = await res.json();
      setTasks(data.data); 
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    if (inputTask.trim() === "") {
      alert("Please enter a task");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ task: inputTask }),
      });

      if (res.ok) {
        fetchTasks(); 
        setInputTask("");
      }
    } catch (error) {
      console.error(error);
    }
  };


  const deleteTask = async (id) => {
    try {
      await fetch(`http://localhost:3000/delete/${id}`, {
        method: "DELETE",
      });

      fetchTasks(); 
    } catch (error) {
      console.error(error);
    }
  };

 
  const editTask = async (taskObj) => {
    const newTask = prompt("Edit your task:", taskObj.task);

    if (newTask !== null && newTask.trim() !== "") {
      try {
        const res = await fetch(`http://localhost:3000/update/${taskObj._id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ task: newTask }),
        });

        if (res.ok) {
          fetchTasks(); 
        }
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <div className="container">
      <h1>ToDo App</h1>
      <form onSubmit={submit}>
        <div className="Task">
          <input
            type="text"
            placeholder="Enter your task"
            value={inputTask}
            onChange={(e) => setInputTask(e.target.value)}
          />
          <button type="submit">Add</button>
        </div>
      </form>

      <table border="1" cellPadding="10" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>#</th>
            <th>Task</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((item, index) => (
            <tr key={item._id}>
              <td>{index + 1}</td>
              <td>{item.task}</td>
              <td>
                <button onClick={() => editTask(item)}>Edit</button>
              </td>
              <td>
                <button onClick={() => deleteTask(item._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Home;