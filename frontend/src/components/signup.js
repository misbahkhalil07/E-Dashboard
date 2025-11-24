"use client";
import { useState } from "react";

const SignUp = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const collectData = () => {
    console.warn(name, email, password);
  };
  return (
    <div className="flex flex-col justify-center items-center space-y-5">
      <h2 className="text-3xl my-3">Register</h2>
      <input
        className="border-[2px] border-sky-300 p-2 w-[30%]"
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="border-[2px] border-sky-300 p-2 w-[30%]"
        type="text"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        className="border-[2px] border-sky-300 p-2 w-[30%]"
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button
        onClick={collectData}
        className="border-[2px] border-black bg-sky-300 p-2 "
        type="button"
      >
        SignUp
      </button>
    </div>
  );
};

export default SignUp;
