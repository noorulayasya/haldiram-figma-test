"use client";

import { customerRecover } from "@/services/password/forgotPassword.service";
import { registerSchema } from "@/validation/registrationForm";
import { useState, useEffect } from "react";
import crossicon from "../../../../public/Assets/cross_icon.svg";

export default function ForgetPasswordSendLink({ isOpen, onClose }: any) {
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({
    message: "",
    type: "",
  });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const emailValidator = registerSchema.shape.email;

  const handleSend = async () => {
    const result = emailValidator.safeParse(value);

    if (!value) {
      setMessage({
        message: "Please enter your email",
        type: "fill",
      });
      return;
    }

    if (!result.success) {
      setMessage({
        message: result.error.issues[0].message,
        type: "regex",
      });
      return;
    }

    try {
      setLoading(true);

      const res = await customerRecover(value);

      if (res.status == "ERROR") {
        throw new Error(res?.message);
      }

      setLoading(false);
      setValue("");
      setMessage({
        message: res.message,
        type: "success",
      });
    } catch (err: any) {
      let message = "";

      if (err.message.includes("Could not find customer")) {
        message = "User enters the wrong email";
      } else {
        message = err.message;
      }
      console.error(err);
      setMessage({
        message: message || "Something went wrong",
        type: "error",
      });
      setLoading(false);
    }
  };

  const isMssageTrue = message?.message ? true : false;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div
        className={`relative flex w-[380px] flex-col ${isMssageTrue ? "gap-1" : "gap-3"} rounded-xl bg-[#FFF1E6] p-6 lg:w-[420px]`}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 cursor-pointer text-xl text-gray-500 hover:text-black"
        >
          <img src={crossicon.src} alt="close" />
        </button>

        <h2 className="mb-4 text-start text-[26px] font-normal tracking-[1.61%] text-[#AF431D] lg:text-[32px]">
          Forgot Password
        </h2>

        <input
          type="email"
          placeholder="Enter your email"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setMessage({
              message: "",
              type: "",
            });
          }}
          className={`w-full rounded-xl bg-[white] p-2 text-[15px] outline-none lg:text-[16px]`}
        />

        {message.type == "fill" && (
          <span className="text-start text-sm text-[#AF431D]">
            {message.message}
          </span>
        )}
        {message.type == "success" && (
          <span className="text-start text-sm text-green-600">
            {message.message}
          </span>
        )}
        {message.type == "error" && (
          <span className="text-start text-sm text-[#AF431D]">
            {message.message}
          </span>
        )}
        {message.type == "regex" && (
          <span className="text-start text-[#AF431D]">{message.message}</span>
        )}
        {/* Send Button */}
        <button
          onClick={handleSend}
          className="w-full cursor-pointer rounded-lg bg-[#AF431D] py-2 text-[16px] tracking-[4%] text-white lg:text-[20px]"
        >
          {loading ? <span>SENDING...</span> : <span>SEND</span>}
        </button>
      </div>
    </div>
  );
}
