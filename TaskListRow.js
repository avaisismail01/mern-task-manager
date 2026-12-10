import "./TaskListRow.css";
import { useRef, useEffect, useContext, useState } from "react";
import { NotificationContext } from "./ViewPage";
import Notification from "./Notification";
import api from "./api";
import { TasksContext } from "./ListView";

export const icons = {
  Food: <i className="fa-solid fa-utensils" style={{ marginRight: "10px" }}></i>,
  Map: <i className="fa-solid fa-map" style={{ marginRight: "10px" }}></i>,
  Meeting: <i className="fa-solid fa-handshake" style={{ marginRight: "10px" }}></i>,
  Travel: <i className="fa-solid fa-plane-arrival" style={{ marginRight: "10px" }}></i>,
  Games: <i className="fa-solid fa-gamepad" style={{ marginRight: "10px" }}></i>,
  Sport: <i className="fa-solid fa-volleyball" style={{ marginRight: "10px" }}></i>,
  Other: <i className="fa-regular fa-circle-question" style={{ marginRight: "10px" }}></i>,
};

export default function TaskListRow({ completed, title, category, dueDate, _id, time, description, path }) {
  const notification = useContext(NotificationContext);
  const updateTask = useContext(TasksContext);
  const checkDIV = useRef(null);

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);
  const [editDescription, setEditDescription] = useState(description);
  const [editCategory, setEditCategory] = useState(category);
  const [editDueDate, setEditDueDate] = useState(dueDate);
  const [editTime, setEditTime] = useState(time);

  const dragStarted = (e) => {
    e.target.classList = "item_row dragging closed";
  };

  const dragEnded = (e) => {
    e.target.classList = "item_row closed";
    if (e.target.id) checkDIV.current.click();
  };

  const removeTask = async () => {
    const { data } = await api.delete(`/tasks/${_id}`);
    if (data.success) {
      notification((currentValue) => {
        if (currentValue)
          return [...currentValue, <Notification msg={data.msg} type="success" />];
        return [<Notification msg={data.msg} type="success" />];
      });
      updateTask((currVal) => !currVal);
    }
  };

  const changeTaskData = async (e) => {
    if (e) e.preventDefault();
    const { data } = await api.put(`/tasks/${_id}`, {
      completed: !completed,
    });
    if (data.success) {
      notification((currentValue) => {
        if (currentValue)
          return [...currentValue, <Notification msg={data.msg} type="success" />];
        return [<Notification msg={data.msg} type="success" />];
      });
      updateTask((currVal) => !currVal);
    }
  };

  const saveEdit = async () => {
    try {
      const { data } = await api.put(`/tasks/${_id}`, {
        title: editTitle,
        description: editDescription,
        category: editCategory,
        dueDate: editDueDate,
        time: editTime,
      });
      if (data.success) {
        notification((currentValue) => {
          if (currentValue)
            return [...currentValue, <Notification msg={data.msg} type="success" />];
          return [<Notification msg={data.msg} type="success" />];
        });
        updateTask((currVal) => !currVal);
        setIsEditing(false);
      }
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  useEffect(() => {
    if (completed) checkDIV.current.classList = "checking checked";
    else checkDIV.current.classList = "checking";
  }, []);

  return (
    <>
      <tr
        className="item_row closed"
        draggable="true"
        onDragStart={dragStarted}
        onDragEnd={dragEnded}
      >
        <td>
          <i
            className="fa-solid fa-chevron-down"
            onClick={(e) => {
              if (
                e.target.parentElement.parentElement.classList.value == "item_row" &&
                e.target.parentElement.parentElement.classList.value != "item_row dragging"
              ) {
                e.target.parentElement.parentElement.classList = "item_row closed";
              } else {
                e.target.parentElement.parentElement.classList = "item_row";
              }
            }}
          ></i>
          <div className="task_row_header">
            <div className="" ref={checkDIV} onClick={changeTaskData}>
              <i className="fa-solid fa-check row"></i>
            </div>
            <div className="task_row_title">
              <span
                style={{
                  textDecorationLine: completed ? "line-through" : "",
                }}
              >
                {title}
                {/*  Delete */}
                <i
                  className="fa-solid fa-calendar-xmark"
                  onClick={removeTask}
                  style={{
                    position: "absolute",
                    bottom: "10px",
                    right: "10px",
                    transition: "0.23s",
                    cursor: "pointer",
                  }}
                ></i>

                {/*  Edit */}
                <i
                  className="fa-solid fa-pen-to-square"
                  onClick={() => setIsEditing(true)}
                  style={{
                    position: "absolute",
                    bottom: "10px",
                    right: "40px",
                    transition: "0.23s",
                    cursor: "pointer",
                    color: "#ff3b3b",
                  }}
                ></i>
              </span>
              <br />
              <i className="fa-solid fa-diagram-successor"></i>
              <div style={{ marginLeft: "10px" }}>
                {icons[category]}
                {category}
              </div>
              <div style={{ marginLeft: "10px" }}>
                <i
                  className="fa-solid fa-calendar-check"
                  style={{ marginRight: "10px" }}
                ></i>
                {dueDate}
              </div>
              <div style={{ marginLeft: "10px" }}>
                <i
                  className="fa-solid fa-hourglass-half"
                  style={{ marginRight: "10px" }}
                ></i>
                {time}
              </div>
              <div style={{ marginLeft: "10px" }}>
                <i
                  className="fa-solid fa-comment"
                  style={{ marginRight: "10px" }}
                ></i>
                {description === "" ? "No description added" : description}
              </div>
            </div>
          </div>
        </td>
      </tr>

      {/*  Edit Modal */}
      {isEditing && (
        <div className="edit-modal">
          <div className="edit-box">
            <h3>Edit Task</h3>
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder="Title"
            />
            <textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              placeholder="Description"
            />
            <input
              type="text"
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value)}
              placeholder="Category"
            />
            <input
              type="date"
              value={editDueDate}
              onChange={(e) => setEditDueDate(e.target.value)}
            />
            <input
              type="time"
              value={editTime}
              onChange={(e) => setEditTime(e.target.value)}
            />
            <div className="edit-buttons">
              <button onClick={saveEdit}>Save</button>
              <button onClick={() => setIsEditing(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
