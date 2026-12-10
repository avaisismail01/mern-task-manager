import "./ViewPage.css";
import Dashboard from "./Dashboard";
import SearchNav from "./SearchNav";
import TaskForm from "./TaskForm";
import { createContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom"; 

export const NotificationContext = createContext();

export default function Main({ view, index, onLogout }) {
  const [notification, setNotification] = useState([]);
  const taskForm = useRef(null);
  const [listView, setListView] = useState(view);
  const [reRenderTasks, setReRenderTasks] = useState(false);
  const [dashboard, setDashboard] = useState(<Dashboard key={index} index={index} />);
  const navigate = useNavigate();


  const handleLogout = () => {
    if (onLogout) onLogout();
    navigate("/login"); 
  };


  const toggleForm = () => {
    if (taskForm.current) {
      taskForm.current.style.display = "flex";
    }
  };


  useEffect(() => {
    setListView((current) => [current]);
  }, [reRenderTasks]);

  
  useEffect(() => {
    setListView(view);
    setDashboard([<Dashboard key={index} index={index} />]);
  }, [view]);

  return (
    <NotificationContext.Provider value={setNotification}>
      <div id="Main">
        {/*  Logout button */}
        <button
          onClick={handleLogout}
          style={{
            position: "absolute",
            top: "10px",
            right: "20px",
            backgroundColor: "#ff4b5c",
            color: "white",
            border: "none",
            padding: "8px 16px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "500",
            boxShadow: "0 0 8px rgba(255,75,92,0.5)",
            transition: "0.3s ease",
            zIndex: 1000,
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#ff6b7c")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#ff4b5c")}
        >
          Logout
        </button>

        {dashboard}

        <div className="main_container">
          <SearchNav />
          <button id="add_task" onClick={toggleForm}>
            <i className="fa-solid fa-plus"></i>
          </button>
          {listView}
          <TaskForm ref={taskForm} reRendertasks={setReRenderTasks} />
        </div>

        {/*  Fixed unique "key" warning here */}
        <div className="notif_container">
          <div>
            {notification &&
              notification.map((notif, index) => (
                <div key={index}>{notif}</div>
              ))}
          </div>
        </div>
      </div>
    </NotificationContext.Provider>
  );
}
