import "./ListView.css";
import api from "./api";
import { useEffect, useState, createContext } from "react";
import TaskListRow from "./TaskListRow";

export const TasksContext = createContext();


export function dragAndDrop(doms) {
  if (doms instanceof NodeList) {
    doms.forEach((dom) => {
      dom.addEventListener("dragover", (container) => {
        container.preventDefault();
        const draggedElement = document.querySelector(".dragging");
        if (draggedElement.parentElement.parentElement.id !== dom.parentElement.id)
          draggedElement.id = "changeMe";
      });
      dom.addEventListener("dragleave", (container) => {
        container.preventDefault();
        const draggedElement = document.querySelector(".dragging");
        draggedElement.id = "";
      });
    });
  } else {
    doms.addEventListener("dragover", (container) => {
      container.preventDefault();
      const draggedElement = document.querySelector(".dragging");
      if (draggedElement.parentElement.id !== doms.id)
        draggedElement.id = "changeMe";
    });

    doms.addEventListener("dragleave", (container) => {
      container.preventDefault();
      const draggedElement = document.querySelector(".dragging");
      draggedElement.id = "";
    });
  }
}

export default function ListView() {
  const [updateTasks, setUpdateTasks] = useState(false);
  const [uncompletedTasks, setUncompletedTasks] = useState();
  const [completedTasks, setCompletedTasks] = useState();


  const [editingTask, setEditingTask] = useState(null);
  const [updatedTitle, setUpdatedTitle] = useState("");
  const [updatedDescription, setUpdatedDescription] = useState("");


  const getTasks = async () => {
    const { data } = await api.get("/tasks");
    if (data.success === true && data.data.length > 0) {
      const uncompleted = data.data
        .filter((e) => e.completed === false)
        .map((e, i) => {
          return (
            <TaskListRow
              key={i}
              {...e}
              onEdit={() => handleEdit(e)}
            />
          );
        });

      if (uncompleted.length > 0)
        setUncompletedTasks([...uncompleted]);
      else
        setUncompletedTasks(<tr className="empty_list"><td>List is empty</td></tr>);

      const completed = data.data
        .filter((e) => e.completed === true)
        .map((e, i) => {
          return (
            <TaskListRow
              key={i}
              {...e}
              onEdit={() => handleEdit(e)} 
            />
          );
        });

      if (completed.length > 0)
        setCompletedTasks([...completed]);
      else
        setCompletedTasks(<tr className="empty_list"><td>List is empty</td></tr>);
    } else {
      setUncompletedTasks(<tr className="empty_list"><td>List is empty</td></tr>);
      setCompletedTasks(<tr className="empty_list"><td>List is empty</td></tr>);
    }
  };

  //  Edit Handlers
  const handleEdit = (task) => {
    setEditingTask(task);
    setUpdatedTitle(task.title);
    setUpdatedDescription(task.description || "");
  };

  const handleUpdate = async () => {
    if (!editingTask) return;

    try {
      await api.put(`/tasks/${editingTask._id}`, {
        title: updatedTitle,
        description: updatedDescription,
      });
      setEditingTask(null);
      setUpdateTasks((prev) => !prev);
    } catch (error) {
      console.error("Error updating task:", error.message);
    }
  };

  useEffect(() => {
    dragAndDrop(document.querySelectorAll("table tbody"));
  }, []);

  useEffect(() => {
    getTasks();
  }, [updateTasks]);

  return (
    <TasksContext.Provider value={setUpdateTasks}>
      <table border={0} id="uncompleted_tasks_table">
        <thead>
          <tr>
            <td style={{ display: "flex", alignItems: "center" }}>
              <h4>TO DO</h4>
              <h6 style={{ margin: 10 }}>
                tasks {uncompletedTasks ? uncompletedTasks.length : 0}
              </h6>
            </td>
          </tr>
        </thead>
        <tbody>{uncompletedTasks}</tbody>
      </table>

      <table id="completed_tasks_table">
        <thead>
          <tr>
            <td style={{ display: "flex", alignItems: "center" }}>
              <h4>COMPLETED</h4>
              <h6 style={{ margin: 10 }}>
                tasks {completedTasks ? completedTasks.length : 0}
              </h6>
            </td>
          </tr>
        </thead>
        <tbody>{completedTasks}</tbody>
      </table>

      {/*  Edit Modal */}
      {editingTask && (
        <div className="edit-modal">
          <div className="edit-box">
            <h3>Edit Task</h3>
            <input
              type="text"
              placeholder="Task title"
              value={updatedTitle}
              onChange={(e) => setUpdatedTitle(e.target.value)}
            />
            <textarea
              placeholder="Task description"
              value={updatedDescription}
              onChange={(e) => setUpdatedDescription(e.target.value)}
            />
            <div className="edit-buttons">
              <button onClick={handleUpdate}>Save</button>
              <button onClick={() => setEditingTask(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </TasksContext.Provider>
  );
}
