"use client";

import { Send } from "lucide-react";
import React, { useState } from "react";
import axios from "axios";
import { API } from "@/core/url";

const Email = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async () => {
    if (!email) {
      setMessage("Email is required.");
      return;
    }

    if (!isValidEmail(email)) {
      setMessage("Please enter a valid email.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await API.post("/email/subscribe", { email });
      console.log("response", response);

      if (response.status === 201) {
        setMessage("Email sent successfully! ✅");
        setEmail("");
      } else {
        setMessage(
          setMessage(
            error.response.data?.message || "Something went wrong. Try again."
          )
        );
      }
    } catch (error) {
      console.error(error);
      setMessage(
        error?.response?.data?.message || "Error sending email. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full mt-3.5 md:w-[90%] flex flex-col gap-2">
      <div className="w-full bg-white/15 flex rounded-md overflow-hidden">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-[85%] h-[55px] px-5 outline-none border-none bg-transparent placeholder-white text-white focus:bg-white/30 transition-colors duration-300"
          placeholder="Email Address"
        />
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-[15%] flex justify-center items-center bg-white/10 hover:bg-white/20 transition-colors duration-300"
        >
          <Send />
        </button>
      </div>
      {message && (
        <p
          className={`text-sm ${
            message.includes("success") ? "text-green-400" : "text-red-400"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default Email;
