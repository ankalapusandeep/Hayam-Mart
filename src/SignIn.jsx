// src/components/SignIn.js

import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { loginUser } from "./store";
import { ToastContainer, toast } from "react-toastify";

import {
  FaUser,
  FaLock,
} from "react-icons/fa";

import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";
import "./SignIn.css";

function SignIn() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const onSubmit = (data) => {
    dispatch(loginUser(data));

    toast.success("Login successful!");

    setTimeout(() => {
      const from = location.state?.from || "/Veg";
      navigate(from, { replace: true });
    }, 100);
  };

  return (
    <div className="signin-page">
      <ToastContainer position="top-right" autoClose={2000} />

      <div className="login-box">
        
        {/* LEFT SIDE */}
        <div className="login-left">
          <h2 className="login-title">Login</h2>

          <form onSubmit={handleSubmit(onSubmit)}>
            
            {/* USERNAME */}
            <div className="input-group-custom">
              <input
                type="text"
                placeholder="Username"
                {...register("userName", {
                  required: "Username is required",
                })}
              />

              <FaUser className="input-icon" />
            </div>

            {errors.userName && (
              <p className="error-text">
                {errors.userName.message}
              </p>
            )}

            {/* PASSWORD */}
            <div className="input-group-custom">
              <input
                type="password"
                placeholder="Password"
                {...register("password", {
                  required: "Password is required",
                })}
              />

              <FaLock className="input-icon" />
            </div>

            {errors.password && (
              <p className="error-text">
                {errors.password.message}
              </p>
            )}

            <button type="submit" className="login-btn">
              Login
            </button>
          </form>

          <p className="signup-text">
            Don't have an account?{" "}
            <Link to="/SignUp">Sign Up</Link>
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="login-right">
          <h1>
            WELCOME
            <br />
            BACK!
          </h1>
        </div>
      </div>
    </div>
  );
}

export default SignIn;