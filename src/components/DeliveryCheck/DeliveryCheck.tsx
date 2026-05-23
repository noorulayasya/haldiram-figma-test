"use client";

import { useEffect, useState } from "react";
import { loadPincodeSetFromCSV } from "@/utils/pincodeLoader";
import { DeliveryCheckProps } from "@/types/types";
import { useAtom } from "jotai";
import { statusAtom } from "@/store/deliveryAtom";

export default function DeliveryCheck({
  fileUrl,
  successMsg,
  errorMsg,
  label,
  placeholder,
  checkButton,
  checkingButton,
  QuantityCheck,
}: DeliveryCheckProps) {
  const [pincode, setPincode] = useState("");
  const [loading, setLoading] = useState(false);
  const [pincodeSet, setPincodeSet] = useState<Set<string>>(new Set());
  const [status, setStatus] = useAtom(statusAtom);
  const [isQuantity, setIsQuantity] = useState<boolen>(true);

  useEffect(() => {
    setPincode("");
    setStatus(null);
  }, []);

  useEffect(() => {
    const hasOnlyDefaultVariant =
      QuantityCheck?.length === 1 &&
      QuantityCheck?.[0]?.label === "Default Title";

    if (hasOnlyDefaultVariant) {
      setIsQuantity(hasOnlyDefaultVariant);
    } else {
      setIsQuantity(false);
    }
  }, []);

  // Load CSV once
  useEffect(() => {
    const loadData = async () => {
      const set = await loadPincodeSetFromCSV(fileUrl);
      setPincodeSet(set);
    };

    loadData();
  }, [fileUrl]);

  const handleCheck = () => {
    if (pincode.length !== 6) {
      setStatus("invalid");
      return;
    }

    setLoading(true);
    setStatus(null);

    setTimeout(() => {
      const result = pincodeSet.has(pincode) ? "available" : "not_available";

      setStatus(result);
      setLoading(false);
    }, 300);
  };

  return (
    <div className={`pt-1 ${isQuantity ? "mb-5" : "mb-0"} `}>
      <p className="mb-3 text-[12px] leading-[100%] font-medium tracking-[6.4%] text-[#1E1E1E] md:text-[20px]! md:font-medium! lg:text-[20px]!">
        {label}
      </p>

      <div className="flex items-baseline gap-2.5 md:gap-4.5">
        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          value={pincode}
          placeholder={placeholder}
          onChange={(e) => {
            setPincode(e.target.value.replace(/\D/g, ""));
            setStatus(null);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleCheck();
            }
          }}
          className="border-b-2 border-gray-500 bg-transparent pr-8 text-[15px] leading-[128%] font-normal tracking-[4%] text-[#00000059] outline-none md:pr-[100.15px] md:text-[16px]"
        />

        <button
          onClick={handleCheck}
          disabled={loading}
          className="cursor-pointer text-[15px] leading-[150%] font-medium tracking-[4%] text-[#1E1E1E] underline decoration-[10.5%] underline-offset-[20%] disabled:opacity-50 md:text-[20px]"
        >
          {loading ? `${checkingButton}` : `${checkButton}`}
        </button>
      </div>

      {status && (
        <p
          className={`mt-2 text-[12px] font-medium ${
            status === "available"
              ? "text-green-600"
              : status === "invalid"
                ? "text-orange-500"
                : "text-red-600"
          }`}
        >
          {status === "available" &&
            (successMsg || "Delivery available in your area")}

          {status === "not_available" &&
            (errorMsg || "Delivery not available in your area")}

          {status === "invalid" && "Please enter a valid 6-digit pincode"}
        </p>
      )}
    </div>
  );
}
