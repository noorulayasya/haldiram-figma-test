//@ts-nocheck

"use client";

import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import PopupNotification from "@/components/PopNotification/PopNotification";
import { customerReset } from "@/services/password/customerReset.service";
import { registerSchema } from "@/validation/registrationForm";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ResetPassword({ data }: any) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [resetUrl, setResetUrl] = useState("");
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [isDisable, setIsDisable] = useState(false);
  const [message, setMessage] = useState({
    message: "",
    type: "",
  });
  const [successNotifyPop, setSuccessNotifyPop] = useState({
    show: false,
    message: "",
    type: "",
  });

  useEffect(() => {
    const customer = localStorage.getItem("customer");
    const token = localStorage.getItem("token");

    if (!customer || !token) {
      router.push("/login");
    }
  }, []);

  useEffect(() => {
    const encoded = searchParams.get("url");

    if (encoded) {
      const decoded = decodeURIComponent(decodeURIComponent(encoded));

      // localStorage.setItem("resetUrl", decoded);
      setResetUrl(decoded);

      router.replace("/reset-password");
    } else {
      const stored = localStorage.getItem("resetUrl");
      if (stored) setResetUrl(stored);
    }
  }, []);

  const passwordValidation = registerSchema.shape.password;
  const handleChange = (e: any) => {
    const { name, value } = e.target;
    const newFormData = { ...formData, [name]: value };
    setFormData(newFormData);

    if (value === "") {
      setMessage({ message: "", type: "" });
      return;
    }

    if (name === "password") {
      const result = passwordValidation.safeParse(value);
      if (!result.success) {
        setMessage({
          message: result.error.issues[0].message,
          type: "regex",
        });
      } else {
        setMessage({ message: "", type: "" });
      }
    }

    if (name === "confirmPassword") {
      if (value !== newFormData.password) {
        setMessage({
          message: "Passwords do not match",
          type: "match",
        });
      } else {
        setMessage({ message: "", type: "" });
      }
    }
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!formData.password) {
      setMessage({
        message: "Please fill New Password",
        type: "fill",
      });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage({
        message: "Passwords do not match",
        type: "match",
      });
      return;
    }

    if (!resetUrl) {
      setMessage({
        message: "Invalid or expired reset link",
        type: "url",
      });

      return;
    }

    try {
      setIsDisable(true);

      const res = await customerReset(formData.password, resetUrl);

      if (res.status === "ERROR") {
        throw new Error(res.message);
      }

      setSuccessNotifyPop({
        message: "Password updated successfully",
        type: "success",
        show: true,
      });

      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (err) {
      let message = "";

      if (err.message.includes("Invalid reset url")) {
        message =
          "Your reset link is no longer valid. Please request a new password reset email.";
      } else {
        message = err.message;
      }

      setSuccessNotifyPop({
        message: message || "Something went wrong",
        show: true,
        type: "error",
      });
    } finally {
      setIsDisable(false);
    }
  };

  return (
    <>
      <div className="max-width-container mt-0.5 hidden w-full pt-0 lg:block lg:pt-5">
        <Breadcrumb />
      </div>
      <main className="mt-0 flex h-[634px] items-center justify-center bg-[#FFF1E6] px-4 lg:mt-10! lg:h-[600px]">
        <section className="w-full max-w-md">
          <div className="w-full text-center lg:w-[80%] lg:text-start">
            <h1 className="text-[26px] text-[#AF431D] md:text-[32px]!">
              Reset Password
            </h1>

            <p className="text-[15px] text-[#797979] lg:text-[18px] lg:text-[#330806]">
              Enter your new password below
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-6 space-y-4 rounded-xl bg-[#FFFFFF] p-6"
          >
            <div className="flex flex-col gap-[14px]">
              <label className="block text-[15px] font-medium text-[#1E1E1E]">
                New Password
              </label>

              <input
                name="password"
                type="password"
                placeholder="Enter new password"
                value={formData.password}
                onChange={handleChange}
                className={`mt-1 w-full rounded-lg border-2 bg-[#F8F8F8] p-3 transition-all outline-none ${
                  message.type === "regex" || message.type === "fill"
                    ? "border-[#AF431D]" // Only turns red for password-specific errors
                    : "border-transparent focus:border-[#AF431D]"
                }`}
              />
              {(message.type === "fill" || message.type === "regex") && (
                <span className="text-sm font-normal text-[#AF431D]">
                  {message.message}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-[14px]">
              <label className="text-[15px] font-medium text-[#1E1E1E]">
                Confirm Password
              </label>

              <input
                name="confirmPassword"
                type="password"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`mt-1 w-full rounded-lg border-2 bg-[#F8F8F8] p-3 transition-all outline-none ${
                  message.type === "match"
                    ? "border-[#AF431D]" // Only turns red if passwords don't match
                    : "border-transparent focus:border-[#AF431D]"
                }`}
              />
              {message.type == "url" && (
                <span className="text-sm font-normal text-[#AF431D]">
                  {message.message}
                </span>
              )}
              {message.type == "match" && (
                <span className="text-sm font-normal text-[#AF431D]">
                  {message.message}
                </span>
              )}
            </div>

            <button
              type="submit"
              disabled={isDisable}
              className={`w-full cursor-pointer rounded-lg bg-[#AF431D] py-3 tracking-[4%] ${isDisable ? "cursor-not-allowed opacity-50" : ""} font-normal text-white md:text-[20px]`}
            >
              RESET PASSWORD
            </button>
          </form>
        </section>

        {successNotifyPop.type == "success" && (
          <PopupNotification
            show={successNotifyPop.show}
            message={successNotifyPop.message}
            type={successNotifyPop.type}
            onClose={(prev: any) =>
              setSuccessNotifyPop({ ...prev, show: false })
            }
          />
        )}
        {successNotifyPop.type == "error" && (
          <PopupNotification
            show={successNotifyPop.show}
            message={successNotifyPop.message}
            type={successNotifyPop.type}
            onClose={(prev: any) =>
              setSuccessNotifyPop({ ...prev, show: false })
            }
          />
        )}
      </main>
    </>
  );
}
