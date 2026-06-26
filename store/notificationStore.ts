'use client';

import { create } from 'zustand';

export type NotificationItem = {
  id: string;
  title: string;
  read: boolean;
};

type NotificationState = {
  unreadCount: number;
  notifications: NotificationItem[];
  setUnreadCount: (count: number) => void;
  setNotifications: (notifications: NotificationItem[]) => void;
};

export const useNotificationStore = create<NotificationState>((set) => ({
  unreadCount: 0,
  notifications: [],
  setUnreadCount: (unreadCount) => set({ unreadCount }),
  setNotifications: (notifications) => set({ notifications }),
}));
