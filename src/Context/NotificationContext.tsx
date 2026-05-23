"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import Notification from "@/components/Notification/Notification";
import { NotificationType } from "@/types/types";

interface NotificationContextType {
  showNotification: (message: string, type: NotificationType) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(
  undefined
);

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [activeNotification, setActiveNotification] = useState<{
    id: number;
    message: string;
    type: NotificationType;
  } | null>(null);

  const showNotification = (message: string, type: NotificationType) => {
    // Setting a unique ID (Date.now()) forces the Notification component
    // to restart its 4s timer if a second item is added quickly.
    setActiveNotification({ id: Date.now(), message, type });
  };

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}
      {activeNotification && (
        <Notification
          key={activeNotification.id}
          message={activeNotification.message}
          type={activeNotification.type}
          onClose={() => setActiveNotification(null)}
        />
      )}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context)
    throw new Error("useNotification must be used within NotificationProvider");
  return context;
};
