"use client";

import { useState } from "react";
import "./account.css";

export default function AccountPage() {
  const [mode, setMode] = useState("login");

  return (
    <div className="vyro-account">
      <div className="vyro-account__card">
        <h1 className="vyro-account__title">MY ACCOUNT</h1>

        <div className="vyro-account__tabs">
          <button
            type="button"
            className={mode === "login" ? "is-active" : ""}
            onClick={() => setMode("login")}
          >
            SIGN IN
          </button>
          <button
            type="button"
            className={mode === "register" ? "is-active" : ""}
            onClick={() => setMode("register")}
          >
            CREATE ACCOUNT
          </button>
        </div>

        <form className="vyro-account__form" onSubmit={(e) => e.preventDefault()}>
          {mode === "register" && (
            <label className="vyro-account__field">
              <span>Full Name</span>
              <input type="text" placeholder="Enter your name" required />
            </label>
          )}

          <label className="vyro-account__field">
            <span>Email Address</span>
            <input type="email" placeholder="you@example.com" required />
          </label>

          <label className="vyro-account__field">
            <span>Password</span>
            <input type="password" placeholder="Enter password" required />
          </label>

          <button type="submit" className="vyro-account__submit">
            {mode === "login" ? "SIGN IN" : "JOIN VYRO"}
          </button>
        </form>
      </div>
    </div>
  );
}
