"use client";
import React, { useState, useEffect, useRef } from "react";
import type { NotificationProps, NotificationType } from "@/types/types";
import { truncateStringData } from "@/utils/truncate.util";

const Notification: React.FC<NotificationProps> = ({
  message,
  type = "success",
  duration = 4000,
  onClose,
}) => {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isReady, setIsReady] = useState(false);

  // We use refs to keep track of time without triggering re-renders
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const remainingTimeRef = useRef<number>(duration);

  useEffect(() => {
    setIsVisible(true);
    const raf = requestAnimationFrame(() => {
      setIsReady(true);
    });
    startTimer();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      cancelAnimationFrame(raf);
    };
  }, []);

  const startTimer = () => {
    startTimeRef.current = Date.now();
    timerRef.current = setTimeout(handleClose, remainingTimeRef.current);
  };

  const pauseTimer = () => {
    setIsPaused(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    // Capture exactly how much time is left
    remainingTimeRef.current -= Date.now() - startTimeRef.current;
  };

  const resumeTimer = () => {
    setIsPaused(false);
    if (remainingTimeRef.current > 0) {
      startTimer();
    }
  };

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  const typeStyles: Record<NotificationType, string> = {
    success: "bg-white border-green-500 text-slate-800",
    error: "bg-white border-red-500 text-slate-800",
    warning: "bg-white border-amber-500 text-slate-800",
    info: "bg-white border-blue-500 text-slate-800",
  };

  const barStyles: Record<NotificationType, string> = {
    success: "bg-green-500",
    error: "bg-red-500",
    warning: "bg-amber-500",
    info: "bg-blue-500",
  };

  return (
    <div
      onMouseEnter={pauseTimer}
      onMouseLeave={resumeTimer}
      role="alert"
      className={`fixed right-2 bottom-2 left-2 z-9999 flex flex-col overflow-hidden rounded-lg border-l-2 text-sm shadow-2xl transition-all duration-300 ease-in-out md:right-5 md:bottom-5 md:left-[unset] md:w-82 md:border-l-4 md:text-base ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
      } ${typeStyles[type]}`}
    >
      <div className="flex items-center justify-between p-2 md:p-4">
        <div className="flex items-center gap-3">
          <div className={`h-2 w-2 shrink-0 rounded-full ${barStyles[type]}`} />
          <p className="font-semibold">{truncateStringData(message, 80)}</p>
        </div>
        <button
          onClick={handleClose}
          className="ml-4 cursor-pointer rounded-full p-1 transition-colors hover:bg-slate-100"
        >
          <svg
            className="h-5 w-5 opacity-60"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      {/* Optimized Timer Bar */}
      <div className="h-0.5 w-full overflow-hidden bg-slate-100 md:h-1">
        <div
          className={`h-full ${barStyles[type]}`}
          style={{
            width: "100%",
            transformOrigin: "left",
            /* The "Magic": We use transform and transition */
            transform: !isReady
              ? "scaleX(1)"
              : isPaused
                ? `scaleX(${remainingTimeRef.current / duration})`
                : "scaleX(0)",
            transition: isPaused
              ? "none"
              : `transform ${remainingTimeRef.current}ms linear`,
          }}
        />
      </div>
    </div>
  );
};

export default Notification;
