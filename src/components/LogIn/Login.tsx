"use client";

import { useState, useMemo } from "react";
import { cartAtom } from "@/store/cart";
import { loginCustomer, getCustomerState } from "@/services/login.service";
import PopupNotification from "../PopNotification/PopNotification";
import Breadcrumb from "../Breadcrumb/Breadcrumb";
import ForgetPasswordSendLink from "../ResetForgotPassword/ForgetPasswordSendLink/ForgetPasswordSendLink";
import { loginContentWarpper } from "@/utils/loginContent.wrapper";
import { renderRichText } from "@/utils/richText";
import { ensureCustomerCart } from "@/services/customerCart.service";
import { fetchCart } from "@/services/cart/getCart.service";
import { useSetAtom } from "jotai";
import { type SiteCopy } from "@/types/types";
import { getCopy } from "@/utils/common.utils";

interface Props {
  data: any;
  siteCopy: SiteCopy;
}

export default function LoginCard({ data, siteCopy }: Props) {
  const setCart = useSetAtom(cartAtom);
  const [formData, setFormData] = useState<{ [key: string]: string }>({});
  const [loginPop, setLoginPop] = useState<{
    show: boolean;
    message: string;
    type: string;
  }>({
    show: false,
    message: "",
    type: "",
  });

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [isForgetPasswordOpen, setisForgetPasswordOpen] =
    useState<boolean>(false);

  const Contentdata = useMemo(() => loginContentWarpper(data), [data]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const email = formData.email;
    const password = formData.password;

    try {
      const state = await getCustomerState(email);

      if (state === "DISABLED") {
        setLoginPop({
          show: true,
          message: getCopy(siteCopy, "custom.account_disabled_error_message"),
          type: "error",
        });
        return;
      }

      if (state === "INVITED") {
        setLoginPop({
          show: true,
          message: getCopy(siteCopy, "custom.account_invited"),
          type: "error",
        });
        return;
      }

      if (state === "ENABLED") {
        const result = await loginCustomer(email, password);
        const token = result.token;

        localStorage.setItem("customer", JSON.stringify(result.customer));
        localStorage.setItem("token", token);

        setLoginPop({
          show: true,
          message: "Login successful",
          type: "success",
        });

        try {
          const activeCartId = await ensureCustomerCart(token);
          const cartData = await fetchCart(activeCartId);

          setCart(cartData);
          localStorage.setItem("user-cart", JSON.stringify(cartData));
        } catch (cartError) {
          console.error("Failed to sync customer cart after login:", cartError);
        }

        setTimeout(() => window.location.reload(), 2000);
      }
    } catch (error: any) {
      let OverRideErrorMessage = error.message;

      if (OverRideErrorMessage.includes("Unidentified customer")) {
        OverRideErrorMessage = "Invalid email or password.";
      } else {
        OverRideErrorMessage = error.message;
      }

      console.error("LOGIN ERROR:", error);
      setLoginPop({
        show: true,
        message: OverRideErrorMessage || "Login failed. Please try again.",
        type: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const registerLinkRaw = Contentdata?.registerPromptText;
  const RegisterLink = registerLinkRaw ? JSON.parse(registerLinkRaw) : null;

  const safeHtml = RegisterLink
    ? renderRichText(RegisterLink)
        .replace(/target="[^"]*"/g, 'target="_self"')
        .replace(/<a /g, "<a ")
    : "";

  return (
    <>
      <div className="max-width-container mt-3! mb-8! flex w-full justify-center md:mt-3.5! md:mb-9! md:justify-start lg:block lg:justify-start">
        <span className="inline-block">
          <Breadcrumb />
        </span>
      </div>

      <div className="bg-[#FFF1E6]">
        <main className="max-width-container pl-0!">
          <div className="flex min-h-158.5 items-center justify-center px-4 md:px-0 lg:min-h-193.5">
            <section
              aria-labelledby="login-heading"
              className="w-full max-w-126"
            >
              <div className="w-full px-7.5 text-center md:px-0 lg:text-start">
                {Contentdata?.heading && (
                  <h1
                    id="login-heading"
                    className="!text-[26px] text-[#AF431D] md:text-[32px]!"
                  >
                    {Contentdata.heading}
                  </h1>
                )}
                {Contentdata?.subheading && (
                  <p className="mt-3.5 !text-[15px] font-normal text-[#797979] md:mt-3 md:text-[15px]! md:tracking-[4%] lg:text-[18px]! lg:text-[#330806]">
                    {Contentdata.subheading}
                  </p>
                )}
              </div>

              <form
                onSubmit={handleSubmit}
                className="mt-10 space-y-5 rounded-xl bg-[#FFFFFF] px-5 py-8 md:rounded-[18px] md:px-8 md:py-8"
              >
                {/* Email Field */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[15px] font-medium text-gray-700"
                  >
                    {Contentdata?.emailLabel}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder={Contentdata?.emailPlaceholder}
                    onChange={handleChange}
                    required
                    pattern="^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$"
                    title="Enter a valid email (example@gmail.com)"
                    aria-required="true"
                    className="mt-3.5 w-full rounded-lg bg-[#F8F8F8] px-4 py-3 outline-none"
                  />
                </div>

                {/* Password Field */}
                <div>
                  <label
                    htmlFor="password"
                    className="block text-[15px] font-medium text-gray-700"
                  >
                    {Contentdata?.password}
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder={Contentdata?.passwordPlaceholder}
                    onChange={handleChange}
                    required
                    pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&]).{6,}$"
                    title="Password must contain capital letter, small letter, number and special character"
                    aria-required="true"
                    className="mt-3.5 w-full rounded-lg bg-[#F8F8F8] px-4 py-3 outline-none"
                  />
                </div>

                {/* Forgot Password */}
                <div className="text-right">
                  <a
                    onClick={() => setisForgetPasswordOpen((prev) => !prev)}
                    className="cursor-pointer text-[15px] leading-[144%] tracking-[4%] underline focus-visible:ring-2 focus-visible:ring-[#A3421E] md:leading-[150%] lg:text-[18px]"
                  >
                    {Contentdata?.forgotPassword}
                  </a>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full cursor-pointer rounded-lg bg-[#AF431D] py-3 tracking-widest text-white hover:bg-[#8a3518] focus-visible:ring-2 focus-visible:ring-[#A3421E] disabled:cursor-not-allowed disabled:opacity-60 md:text-[20px]"
                >
                  {submitting ? "Please wait..." : Contentdata?.loginButtonText}
                </button>
              </form>

              {RegisterLink && (
                <div className="mt-8! text-center text-[15px] md:mt-10! md:text-[18px] md:leading-[150%] md:font-normal md:tracking-[4%]">
                  <span
                    dangerouslySetInnerHTML={{
                      __html: safeHtml,
                    }}
                  />
                </div>
              )}

              {loginPop.show && (
                <PopupNotification
                  show={loginPop.show}
                  message={loginPop.message}
                  type={loginPop.type}
                  onClose={() =>
                    setLoginPop({ show: false, message: "", type: "" })
                  }
                />
              )}

              {isForgetPasswordOpen && (
                <ForgetPasswordSendLink
                  isOpen={isForgetPasswordOpen}
                  onClose={() => setisForgetPasswordOpen(false)}
                />
              )}
            </section>
          </div>
        </main>
      </div>
    </>
  );
}
