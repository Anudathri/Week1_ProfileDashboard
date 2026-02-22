import { useState } from "react";
import ProfileCard from "./components/ProfileCard";
import StatusPanel from "./components/StatusPanel";
import "./App.css";

function App() {
  const [user, setUser] = useState({
    name: "Anu Dathri",
    role: "Frontend Developer",
    status: "Active"
  });

  const changeStatus = () => {
    const newStatus =
      user.status === "Active"
        ? "Busy"
        : user.status === "Busy"
        ? "Offline"
        : "Active";

    setUser({ ...user, status: newStatus });
  };

  return (
    <div className="dashboard">
      <h1>Profile Dashboard</h1>

      <ProfileCard name={user.name} role={user.role} />
      
      <StatusPanel 
        status={user.status} 
        changeStatus={changeStatus} 
      />
    </div>
  );
}

export default App;
