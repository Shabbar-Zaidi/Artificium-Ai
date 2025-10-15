import { GoogleOAuthProvider, useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import React from "react";

function GoogleSignin() {
  // const navigate = useNavigate()
  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        // Get Google profile info using the access_token
        const userInfo = await axios.get("https://www.googleapis.com/oauth2/v3/userinfo", {
          headers: {
            Authorization: `Bearer ${tokenResponse.access_token}`,
          },
        });

        // Send user info to your backend
        const res = await axios.post("http://localhost:8080/api/auth/google", {
          user: userInfo.data,
        });

        console.log(res.data);
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        // navigate('/profile')
        window.location.href = "/profile";
      } catch (err) {
        console.error(err);
      }
    },
    onError: (err) => console.error("Login Failed:", err),
  });
  const handleError = () => {
    console.log("Login Failed");
  };

  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <button className="bg-[#1A1D21] text-white px-5 py-2 rounded-lg cursor-pointer" onClick={() => login()}>
        Continue with Google
      </button>
      <div className="App">{/* <GoogleLogin onSuccess={handleSuccess} onError={handleError} /> */}</div>
    </GoogleOAuthProvider>
  );
}

export default GoogleSignin;
