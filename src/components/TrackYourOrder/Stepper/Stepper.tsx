//@ts-nocheck

import { useEffect, useState } from "react";

const STEPS = ["Order Placed", "Packed", "Shipped", "Delivered"];

const getCurrentStep = (status: string) => {
  switch (status) {
    case "UNFULFILLED":
      return 0;
    case "PACKED":
      return 1;
    case "FULFILLED":
      return 2;
    case "DELIVERED":
      return 3;
    default:
      return 0;
  }
};

const Stepper = ({ orderData }) => {
  const [animatedStep, setAnimatedStep] = useState(-1);

  if (!orderData) {
    return;
  }

  const currentStep = getCurrentStep(orderData.fulfillmentStatus);

  useEffect(() => {
    if (currentStep < 0) return;

    let i = 0;

    const interval = setInterval(() => {
      setAnimatedStep(i);

      if (i === currentStep) {
        clearInterval(interval);
      }

      i++;
    }, 500);

    return () => clearInterval(interval);
  }, [currentStep]);

  const history = [
    {
      data: orderData?.createdAt,
      text: "Order place (Warehouse)",
    },
    {
      data: orderData?.createdAt,
      text: "Packed",
    },
    {
      data: orderData?.createdAt,
      text: "Shipped (In Transit)",
    },
  ];

  return (
    <div className="mx-auto w-full p-4 font-sans md:p-8">
      <div className="animate-in fade-in duration-500">
        {/* Header */}
        <div className="mb-6 border-b pb-4 text-sm md:text-base">
          <h2 className="mb-2 text-lg font-bold">
            Delivery Status for order {orderData?.number}
          </h2>
          <p className="leading-relaxed text-gray-600">
            <span className="font-bold">Date:</span>{" "}
            {new Date(orderData?.createdAt).toDateString()} |
            <span className="ml-2 font-bold">Status:</span>{" "}
            {orderData?.fulfillmentStatus} |
            <span className="ml-2 font-bold">Total Price:</span> ₹
            {orderData?.amount} |
            <span className="ml-2 font-bold">Comment:</span> Your order is on
            the way!
          </p>
        </div>

        {/* Stepper */}
        <div className="no-scrollbar relative mb-10 flex items-center justify-between overflow-x-auto pt-4">
          {STEPS.map((step, index) => {
            const isVisited = index <= animatedStep;
            const isLast = index === STEPS.length - 1;
            const isFirst = index === 0;

            return (
              <div
                key={index}
                className="relative flex flex-1 flex-col items-center"
              >
                <span
                  className={`mb-3 text-[10px] font-bold whitespace-nowrap transition-colors duration-500 md:text-xs ${isVisited ? "text-green-600" : "text-gray-400"}`}
                >
                  {step}
                </span>

                <div className="flex w-full items-center">
                  <div
                    className={`h-[3px] flex-1 transition-colors duration-700 ${isFirst ? "bg-transparent" : isVisited ? "bg-green-500" : "bg-gray-200"}`}
                  />

                  <div
                    className={`z-10 flex h-6 w-6 flex-shrink-0 transform items-center justify-center rounded-full border-2 transition-all duration-500 ${isVisited ? "scale-110 border-green-500 bg-green-500 text-white" : "border-gray-300 bg-white"}`}
                  >
                    {isVisited && (
                      <span className="text-[12px] leading-none">✓</span>
                    )}
                  </div>

                  <div
                    className={`h-[3px] flex-1 transition-colors duration-700 ${isLast ? "bg-transparent" : index < animatedStep ? "bg-green-500" : "bg-gray-200"}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Stepper;
