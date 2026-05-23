//@ts-nocheck
"use client";

import { getOrderByTracking } from "@/services/getOrderByTracking.service";
import { orderTrackingWrapper } from "@/utils/orderTrackingWrapper";
import Stepper from "./Stepper/Stepper";
import { useRef, useState } from "react";
import Breadcrumb from "../Breadcrumb/Breadcrumb";
// import { useNotification } from "@/Context/NotificationContext";

const TrackYourOrder = ({ trackerContentData }) => {
  const [isShowStepper, setIsShowStepper] = useState(false);
  const [OderIdValue, setOderIdValue] = useState("");
  const [orderData, setOrderData] = useState(null);
  const [messageNotify, setMessageNotify] = useState({
    message: "",
    type: "",
  });

  //  const {showNotification} = useNotification;

  const stepperRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    let trimvalue = OderIdValue.trim();

    if (!trimvalue) {
      // showNotification()
      setMessageNotify({
        message: "Please enter your Order ID.",
        type: "Fill",
      });
      return;
    }

    if (isNaN(trimvalue)) {
      setMessageNotify({
        message: "No order found with the provided Tracking Number.",
        type: "Valid",
      });
      return;
    }

    try {
      const result = await getOrderByTracking(trimvalue);

      // SAFE CHECK
      if (!result) {
        setMessageNotify({
          message: "Something went wrong",
          type: "error",
        });
        return;
      }

      const wrapper = orderTrackingWrapper(result);

      //  wrapper safety
      if (!wrapper || !wrapper.findByTracking) {
        setMessageNotify({
          message: "Data processing error",
          type: "error",
        });
        return;
      }

      const order = wrapper.findByTracking(trimvalue);

      if (!order) {
        setMessageNotify({
          message: "Order not Found",
          type: "Not-found",
        });
        return;
      }

      const formatted = wrapper.format(order);

      setOrderData(formatted);
      setIsShowStepper(true);

      setTimeout(() => {
        if (stepperRef.current) {
          stepperRef.current.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }
      }, 100);
    } catch (error) {
      console.error("Tracking Error:", error);
      setMessageNotify({
        message: "Server error, try again",
        type: "error",
      });
    }
  };

  //  prevent crash if data not loaded yet
  if (!trackerContentData) return null;

  return (
    <>
      <div className="max-width-container mt-0.5 hidden w-full pt-0 lg:block lg:pt-5">
        <Breadcrumb />
      </div>

      <div
        className={`flex flex-col ${
          isShowStepper ? "h-full" : "h-[517px] lg:h-[615px]"
        } mt-0 w-full items-center justify-center bg-[#FFF1E6] px-5 lg:mt-10`}
      >
        <div className="lg:w-[504px]!">
          <h2 className="text-center text-[26px] text-[#AF431D] lg:text-left lg:text-[32px]">
            {trackerContentData?.title || ""}
          </h2>

          <p className="mb-6 text-center text-[15px] text-[#797979] lg:text-left lg:text-[18px]">
            {trackerContentData?.description || ""}
          </p>

          <form
            onSubmit={handleSubmit}
            className={`flex w-full flex-col gap-3 rounded-xl bg-white p-8`}
          >
            <label className="text-[15px] text-[#1E1E1E]">
              {trackerContentData?.label || ""}
            </label>

            <input
              type="text"
              placeholder={trackerContentData?.placeholder || ""}
              className="w-full rounded-xl bg-[#F8F8F8] px-3 py-2 outline-none"
              value={OderIdValue}
              onChange={(e) => {
                setOderIdValue(e.target.value);
                setIsShowStepper(false);
                setMessageNotify({ message: "", type: "" });
              }}
            />

            {messageNotify.message && (
              <span className="text-start text-sm text-[#AF431D]">
                {messageNotify.message}
              </span>
            )}

            <button
              type="submit"
              className="w-full cursor-pointer rounded-lg bg-[#AF431D] py-2 text-white"
            >
              {trackerContentData?.buttonText || "Submit"}
            </button>
          </form>

          {/*  Safe Image Render */}
          {trackerContentData?.logo?.url && (
            <div className="mt-10">
              <img
                src={trackerContentData.logo.url}
                alt={trackerContentData?.altText || "logo"}
              />
            </div>
          )}
        </div>

        {/* Message */}

        {/* Stepper */}
        {isShowStepper && orderData && (
          <div ref={stepperRef} className="w-full lg:w-[900px]">
            <Stepper orderData={orderData} />
          </div>
        )}
      </div>
    </>
  );
};

export default TrackYourOrder;
