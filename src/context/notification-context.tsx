"use client";

import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';

type Notification = {
  id: string;
  title: string;
  description: string;
  read?: boolean;
};

type NotificationContextType = {
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'read'>) => void;
};

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = useCallback((notification: Omit<Notification, 'read'>) => {
    // Prevent duplicate notifications
    setNotifications(prev => {
        if(prev.find(n => n.id === notification.id || n.title === notification.title)) {
            return prev;
        }
        return [{ ...notification, read: false }, ...prev]
    });
  }, []);


  return (
    <NotificationContext.Provider value={{ notifications, addNotification }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};
