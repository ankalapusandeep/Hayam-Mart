// src/components/SignUp.js

import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import {
  useNavigate,
  Link,
  useLocation,
} from "react-router-dom";

import { registerUser } from "./store";

import {
  FaUser,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";

import { ToastContainer, toast } from "react-toastify";

import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";

import "./SignUp.css";

function SignUp() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const password = watch("password");

  const onSubmit = (data) => {
    dispatch(registerUser(data));

    toast.success(
      "Registered successfully! Please sign in."
    );

    navigate("/SignIn", {
      state: location.state,
    });
  };

  return (
    <div className="signup-page">
      <ToastContainer
        position="top-right"
        autoClose={2000}
      />

      <div className="register-box">

        {/* LEFT SIDE */}
        <div className="register-left">
          <h1>
            WELCOME!
          </h1>
        </div>

        {/* RIGHT SIDE */}
        <div className="register-right">

          <h2 className="register-title">
            Register
          </h2>

          <form onSubmit={handleSubmit(onSubmit)}>

            {/* USERNAME */}
            <div className="input-group-custom">
              <input
                type="text"
                placeholder="Username"
                {...register("userName", {
                  required:
                    "Username is required",
                })}
              />

              <FaUser className="input-icon" />
            </div>

            {errors.userName && (
              <p className="error-text">
                {errors.userName.message}
              </p>
            )}

            {/* EMAIL */}
            <div className="input-group-custom">
              <input
                type="email"
                placeholder="Email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message:
                      "Invalid email address",
                  },
                })}
              />

              <FaEnvelope className="input-icon" />
            </div>

            {errors.email && (
              <p className="error-text">
                {errors.email.message}
              </p>
            )}

            {/* PASSWORD */}
            <div className="input-group-custom">
              <input
                type="password"
                placeholder="Password"
                {...register("password", {
                  required:
                    "Password is required",
                  minLength: {
                    value: 6,
                    message:
                      "Password must be at least 6 characters",
                  },
                })}
              />

              <FaLock className="input-icon" />
            </div>

            {errors.password && (
              <p className="error-text">
                {errors.password.message}
              </p>
            )}

            {/* CONFIRM PASSWORD */}
            <div className="input-group-custom">
              <input
                type="password"
                placeholder="Confirm Password"
                {...register(
                  "confirmPassword",
                  {
                    required:
                      "Confirm Password is required",

                    validate: (value) =>
                      value === password ||
                      "Passwords do not match",
                  }
                )}
              />

              <FaLock className="input-icon" />
            </div>

            {errors.confirmPassword && (
              <p className="error-text">
                {
                  errors.confirmPassword
                    .message
                }
              </p>
            )}

            <button
              type="submit"
              className="register-btn"
            >
              Register
            </button>
          </form>

          <p className="signin-text">
            Already have an account?{" "}
            <Link to="/SignIn">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignUp;