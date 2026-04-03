import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Auth = () => {
  const { isAuthenticated, toggleAuth } = useContext(AuthContext);

  return (
    <div>
      <h2>Click on the checkbox to get authenticated</h2>

      {isAuthenticated && (
        <p style={{ color: "blue" }}>
          You are now authenticated, you can proceed
        </p>
      )}

      <label>
        <input
          type="checkbox"
          checked={isAuthenticated}
          onChange={toggleAuth}
        />
        I'm not a robot
      </label>
    </div>
  );
};

export default Auth;