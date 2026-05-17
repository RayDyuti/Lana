import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post("http://localhost:3000/login", { email, password })
      .then((response) => {
        const { message } = response.data;
        if (message === "Success") {
          console.log("Login Successful");
          navigate("/home");
        } else {
          console.error("Login Failed:");
          alert("Wrong Email or Password")
        }
      })
      .catch((error) => {
        console.error("Error during login:", error);
      });
  };

  const handleSignUp = () => {
    navigate("/signup");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <div className="bg-white shadow-md rounded-lg max-w-md w-full p-8">
        <h1 className="text-2xl font-bold mb-4 text-center text-black ">Sign In</h1>
        <p className="text-gray-500 text-center mb-6">
          Enter your email and password to Sign In.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block font-medium text-gray-700">
              Your email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="input input-bordered w-full mt-2"
              placeholder="name@mail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block font-medium text-gray-700"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="input input-bordered w-full mt-2"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="terms"
              name="terms"
              className="checkbox checkbox-sm checkbox-success "
            />
            <label htmlFor="terms" className="text-sm text-gray-600">
              I agree to the{" "}
              <a href="#terms" className="text-blue-500 hover:underline">
                Terms and Conditions
              </a>
            </label>
          </div>
          <button
            type="submit"
            className="btn btn-primary w-full mt-4"
          >
            Sign In
          </button>
        </form>
        <div className="flex justify-between items-center mt-4">
          <a
            href="#forgot-password"
            className="text-blue-500 text-sm hover:underline"
          >
            Forgot Password
          </a>
        </div>
        <button
          onClick={handleSignUp}
          className="btn btn-ghost text-black w-full mt-4"
        >
         Dont Have a Account?  Sign Up now!
        </button>
      </div>
    </div>
  );
};

export default SignIn;
