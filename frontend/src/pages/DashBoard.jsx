
import { useEffect, useState } from "react";
import {
  dummyAdminDashboardData,
  dummyStudentDashboardData,
} from "../assets/assets";

import Loading from "../components/Loading";
import StudentDashboard from "../components/StudentDashboard";
import AdminDashboard from "../components/AdminDashboard";
const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = JSON.parse(sessionStorage.getItem("user"));

    if (user.role === "ADMIN") {
      setData(dummyAdminDashboardData);
    } else if (user.role === "STUDENT") {
      setData(dummyStudentDashboardData);
    } else if (user.role === "TRAINER") {
      // Temporary dummy data until we create trainer data
      setData({
        role: "TRAINER",
        name: user.name,
      });
    }

    setLoading(false);
  }, []);

  if (loading) return <Loading />;

  if (!data) {
    return (
      <p className="text-center text-slate-500">
        Failed to load Dashboard
      </p>
    );
  }

  if (data.role === "ADMIN") {
    return <AdminDashboard data={data} />;
  }

  if (data.role === "TRAINER") {
    return <TrainerDashboard data={data} />;
  }

  if (data.role === "STUDENT") {
    return <StudentDashboard data={data} />;
  }

  return null;
};

export default Dashboard;
