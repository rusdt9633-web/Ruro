"use client";

// Simple local storage based data management to replace Firebase

export const STORAGE_KEYS = {
  USERS: "bluepeak_users",
  SHIPMENTS: "bluepeak_shipments",
  CURRENT_USER: "bluepeak_current_user",
  ADDRESSES: "bluepeak_addresses",
  DOCUMENTS: "bluepeak_documents",
  NOTIFICATIONS: "bluepeak_notifications",
  ACTIVITY: "bluepeak_activity",
};

export interface Shipment {
  id: string;
  trackingId: string; // e.g., BPK-7842-5196-NGUS
  bookingRef: string;
  pickupRef?: string;
  createdAt: string;
  status: string; // Current Status
  currentLocation?: string;
  userId?: string;
  sender: {
    fullName: string;
    city: string;
    country: string;
    street: string;
    zip: string;
  };
  recipient: {
    fullName: string;
    city: string;
    country: string;
    street: string;
    zip: string;
  };
  shipmentInfo: {
    type: string;
    purpose: string;
    category: string;
    service: string;
    weight: string;
    dimensions: string;
    declaredValue: string;
  };
  timeline: Array<{
    status: string;
    location: string;
    timestamp: string;
    description: string;
  }>;
  estimatedDelivery: string;
  documents: {
    labelUrl: string;
    invoiceUrl: string;
    qrCode: string;
    barcode: string;
  };
}

export const getStorageData = (key: string) => {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

export const setStorageData = (key: string, data: any) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(data));
};

export const getCurrentUser = () => {
  if (typeof window === "undefined") return null;
  const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return user ? JSON.parse(user) : null;
};

export const setCurrentUser = (user: any) => {
  if (typeof window === "undefined") return;
  if (user) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }
};

export const addUser = (user: any) => {
  const users = getStorageData(STORAGE_KEYS.USERS);
  users.push(user);
  setStorageData(STORAGE_KEYS.USERS, users);
};

export const findUser = (email: string) => {
  const users = getStorageData(STORAGE_KEYS.USERS);
  console.log("findUser: email searched:", email);
  console.log("findUser: all users in storage:", users);
  const user = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
  console.log("findUser: found user:", user);
  return user;
};

export const addShipment = (shipment: any) => {
  const shipments = getStorageData(STORAGE_KEYS.SHIPMENTS);
  shipments.push(shipment);
  setStorageData(STORAGE_KEYS.SHIPMENTS, shipments);
};

export const getUserShipments = (userId: string) => {
  const shipments = getStorageData(STORAGE_KEYS.SHIPMENTS);
  return shipments.filter((s: any) => s.userId === userId);
};

export const findShipmentByTracking = (trackingId: string) => {
  const shipments = getStorageData(STORAGE_KEYS.SHIPMENTS);
  return shipments.find((s: any) => s.trackingId === trackingId);
};

export interface Notification {
  id: string;
  type: 'shipment' | 'invoice' | 'system' | 'message';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface ActivityLog {
  id: string;
  message: string;
  timestamp: string;
  location?: string;
  type: 'info' | 'success' | 'warning' | 'alert';
}

export const getUserNotifications = (userId: string): Notification[] => {
  const all = getStorageData(STORAGE_KEYS.NOTIFICATIONS);
  return all.filter((n: any) => n.userId === userId);
};

export const getUserActivityLogs = (userId: string): ActivityLog[] => {
  const all = getStorageData(STORAGE_KEYS.ACTIVITY);
  return all.filter((a: any) => a.userId === userId);
};

export const getUserAddresses = (userId: string) => {
  const all = getStorageData(STORAGE_KEYS.ADDRESSES);
  return all.filter((a: any) => a.userId === userId);
};

export const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'> & { userId: string }) => {
  const all = getStorageData(STORAGE_KEYS.NOTIFICATIONS);
  const newNotification: Notification = {
    ...notification,
    id: `notif-${Date.now()}`,
    timestamp: new Date().toISOString(),
    read: false,
  };
  all.push(newNotification);
  setStorageData(STORAGE_KEYS.NOTIFICATIONS, all);
};

export const addActivityLog = (log: Omit<ActivityLog, 'id' | 'timestamp'> & { userId: string }) => {
  const all = getStorageData(STORAGE_KEYS.ACTIVITY);
  const newLog: ActivityLog = {
    ...log,
    id: `log-${Date.now()}`,
    timestamp: new Date().toISOString(),
  };
  all.push(newLog);
  setStorageData(STORAGE_KEYS.ACTIVITY, all);
};
