"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Breadcrumb from "../Breadcrumb/Breadcrumb";
import PopupNotification from "../PopNotification/PopNotification";

const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;

export default function PasswordVerification({ serverStoreData }) {
  const router = useRouter();
  const pathURl = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (pathURl.startsWith("/activate-account")) {
      router.push("/");
    }
  }, []);

  const [popup, setPopup] = useState({ message: "", type: "", show: false });
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");
  const [storeData] = useState(serverStoreData);

  useEffect(() => {
    const url = searchParams.get("url");
    if (url) {
      const parts = url.split("/");
      const customerId = parts[parts.length - 2];
      const token = parts[parts.length - 1];
      sessionStorage.setItem(
        "activationData",
        JSON.stringify({ customerId, token })
      );
      router.replace("/activate-account");
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  };

  const handleSubmit = async () => {
    if (!formData.password || !formData.confirmPassword) {
      setMessage("Please fill both fields");
      return;
    }
    if (!passwordRegex.test(formData.password)) {
      setMessage(
        "Min 8 chars with uppercase, lowercase, number & special character."
      );
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    const stored = sessionStorage.getItem("activationData");
    if (!stored) {
      setMessage("Invalid activation session");
      return;
    }

    const { customerId, token } = JSON.parse(stored);

    try {
      const res = await fetch("/api/activatecustomer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerId,
          token,
          password: formData.password,
        }),
      });

      const result = await res.json();

      if (result.success) {
        localStorage.setItem("token", result.accessToken);
        setPopup({
          message: "Account activated successfully",
          type: "success",
          show: true,
        });
        setTimeout(() => router.push("/login"), 1000);
      } else {
        setPopup({ message: result.error, type: "error", show: true });
      }
    } catch (err: any) {
      setPopup({
        message: err.message || "Something went wrong",
        type: "error",
        show: true,
      });
    }
  };

  return (
    <>
      <div className="max-width-container w-full pt-3 pb-5 lg:pt-5">
        <div className="mx-auto w-fit lg:mx-0">
          <Breadcrumb />
        </div>
      </div>

      <div className="bg-[#FFF1E6]">
        <div className="max-width-container flex h-[517px]! items-center justify-center lg:h-[694px]!">
          <div className="flex w-full flex-col gap-[32px] px-2 lg:w-[504px]">
            <div className="flex flex-col gap-[14px] text-center lg:text-start">
              <h2 className="text-[26px] text-[#AF431D] lg:text-[32px]">
                {storeData?.heading?.value}
              </h2>
              <p className="text-[15px] text-[#797979] lg:text-[18px]">
                {storeData?.subheading?.value}
              </p>
            </div>

            <div className="w-full rounded-2xl bg-white p-6">
              <label className="mb-1 block text-[15px]">
                {storeData?.passwordLabel?.value}
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                className="mb-4 w-full rounded-xl bg-[#F8F8F8] px-3 py-2"
              />

              <label className="mb-1 block text-[15px]">
                {" "}
                {storeData?.confirmPasswordLabel?.value}
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                className="w-full rounded-xl bg-[#F8F8F8] px-3 py-2"
              />

              {message && (
                <p className="mt-3 text-sm text-[#AF431D]">{message}</p>
              )}

              <button
                onClick={handleSubmit}
                className="mt-5 w-full cursor-pointer rounded-lg bg-[#AF431D] py-2 text-white"
              >
                {storeData?.submitButtonLabel?.value}
              </button>
            </div>
          </div>
        </div>

        {popup.show && (
          <PopupNotification
            show={popup.show}
            message={popup.message}
            type={popup.type}
            onClose={() => setPopup((prev) => ({ ...prev, show: false }))}
          />
        )}
      </div>
    </>
  );
}
