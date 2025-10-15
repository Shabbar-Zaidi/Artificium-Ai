import React, { useEffect } from "react";
import { assets } from "../assets/assets.js";
import axios from "axios";

const Profile = ({ user, setUser }) => {
  useEffect(() => {
    const fetchProtectedData = async () => {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:8080/api/auth/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("Protected data:", res.data.user);
      setUser(res.data.user);
    };
    fetchProtectedData();
  }, []);

  return (
    <div className="bg-[rgb(19,22,25)] text-white h-screen">
      <div className="flex flex-col justify-center items-center h-full gap-4">
        <img className="w-50 h-50 rounded-full" src={user.picture} alt="" />
        <h2>Welcome, {user.name}</h2>
        <p>Email: {user.email}</p>
      </div>
    </div>
  );
};

export default Profile;
