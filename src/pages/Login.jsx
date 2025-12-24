import React from "react";
import personImg from "../assets/images/introsection.png";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  return (
    <div className="container login-container">
      <div className="row align-items-center min-vh-100">
        {/* LEFT SIDE – LOGIN FORM */}
        <div className="col-md-6 px-5">
          <h1 className="fw-bold">Login to your account</h1>

          <p className="para-text mb-4">
            its easy! just take a minute and provide the details
          </p>

          <form>
            <div className="mb-4">
              <label>Email or Phone</label>
              <input
                type="text"
                className="form-control custom-input"
                placeholder="email or phone"
              />
            </div>

            <div className="mb-4">
              <label>Password</label>
              <input
                type="password"
                className="form-control custom-input"
                placeholder="password"
              />
            </div>

            <button className="login-btn w-100">Login</button>
          </form>

          <p className="text-center mt-3">
            Didn’t Have An Account?{" "}
            <span
              className="signup-link"
              onClick={() => {
                navigate("/signup");
              }}
            >
              Signup
            </span>
          </p>
        </div>

        {/* RIGHT SIDE – IMAGE */}
        <div className="col-md-6 d-none d-md-flex justify-content-center align-items-center">
          <div className="image-bg">
            <img
              src={personImg}
              alt="person"
              className="img-fluid person-img"
            />
          </div>
        </div>
      </div>

      {/* STYLES */}
      <style>{`
        .login-container {
          background-color: #ffffff;
        }

        .para-text {
          font-family: sans-serif;
          font-size: 18px;
          font-weight: 400;
          color: #2f2f2f;
        }

        /* INPUT FIELDS – BOOTSTRAP OVERRIDE */
        .custom-input {
          height: 52px;
          border: none !important;            /* remove bootstrap border */
          border-radius: 10px !important;        /* remove bootstrap radius */
          background-color: #f5f7fb !important;
          box-shadow: none !important;
          box-sizing: border-box;              /* prevent layout shift */
        }

        .custom-input:hover,
        .custom-input:focus {
          border: 1.5px solid #000 !important;  /* thick black border */
          background-color: #f5f7fb !important;
          box-shadow: none !important;
          outline: none !important;
        }

        /* LOGIN BUTTON */
        .login-btn {
          background-color: #3b3f8c;
          color: white;
          height: 52px;
          border-radius: 14px;
          font-size: 20px;
          font-weight: 500;
          border: none;
        }

        .login-btn:hover {
          background-color: #dc143d;
        }

        /* SIGNUP LINK */
        .signup-link {
          color: red;
          cursor: pointer;
          font-weight: 500;
        }


        .person-img {
          max-width: 700px;
        }
      `}</style>
    </div>
  );
}
