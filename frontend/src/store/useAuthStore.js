import { create } from "zustand";
import axios from "axios";
import toast from "react-hot-toast";

axios.defaults.withCredentials = true;

const BASE_URL = (
  import.meta.env.VITE_BACKEND_URL !== undefined
    ? import.meta.env.VITE_BACKEND_URL
    : "http://localhost:5000"
).trim();

const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem("authUser")) || null;
  } catch {
    return null;
  }
};

export const useAuthStore = create((set) => ({
  authUser: getStoredUser(),
  isAuth: Boolean(getStoredUser()),
  isCheckingAuth: false,
  users: [],
  isLoadingUsers: false,

  checkAuth: async () => {
    set({ isCheckingAuth: true });
    try {
      const response = await axios.get(`${BASE_URL}/api/user/session`);
      const user = response.data?.user || null;
      set({ authUser: user, isAuth: Boolean(user), isCheckingAuth: false });
      if (user) {
        localStorage.setItem("authUser", JSON.stringify(user));
      } else {
        localStorage.removeItem("authUser");
      }
    } catch {
      set({ authUser: null, isAuth: false, isCheckingAuth: false });
      localStorage.removeItem("authUser");
    }
  },

  login: async (data) => {
    try {
      const response = await axios.post(`${BASE_URL}/api/user/login`, data);
      const user = response.data.user || response.data;
      set({ authUser: user, isAuth: true });
      localStorage.setItem("authUser", JSON.stringify(user));
      toast.success(
        user?.role === "admin" ? "Logged in as Admin" : "Login successful"
      );
      return { success: true, user };
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Login failed");
      return { success: false, message: error.response?.data?.message };
    }
  },

  logout: async () => {
    try {
      await axios.post(`${BASE_URL}/api/user/logout`);
      set({ authUser: null, isAuth: false, isCheckingAuth: false });
      localStorage.removeItem("authUser");
      toast.success("Logged out successfully");
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Logout failed");
    }
  },

  signup: async (data) => {
    try {
      const response = await axios.post(`${BASE_URL}/api/user/register`, data);
      const user = response.data.user || response.data;
      set({ authUser: user, isAuth: true });
      localStorage.setItem("authUser", JSON.stringify(user));
      toast.success("Signup successful");
      return { success: true, user };
    } catch (error) {
      toast.error(error.response?.data?.message || "Signup failed");
      return { success: false, message: error.response?.data?.message };
    }
  },

  getAllUsers: async () => {
    set({ isLoadingUsers: true });
    try {
      const response = await axios.get(`${BASE_URL}/api/user/all`);
      set({ users: Array.isArray(response.data) ? response.data : [], isLoadingUsers: false });
      return response.data;
    } catch (error) {
      set({ isLoadingUsers: false });
      toast.error(error.response?.data?.message || "Failed to load users");
      return [];
    }
  },

  deleteUser: async (userId) => {
    try {
      await axios.delete(`${BASE_URL}/api/user/${userId}`);
      set((state) => ({
        users: state.users.filter((u) => u._id !== userId),
      }));
      toast.success("User deleted successfully");
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete user");
      return { success: false };
    }
  },

  getFavoriteQuestion: async (username) => {
    try {
      const response = await axios.post(`${BASE_URL}/api/user/forgot-password/question`, {
        username,
      });
      return { success: true, data: response.data };
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to find account");
      return { success: false, message: error.response?.data?.message };
    }
  },

  resetPassword: async (data) => {
    try {
      const response = await axios.post(`${BASE_URL}/api/user/forgot-password/reset`, data);
      toast.success(response.data?.message || "Password reset successfully");
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to reset password");
      return { success: false, message: error.response?.data?.message };
    }
  },

  changePassword: async (data) => {
    try {
      const response = await axios.put(`${BASE_URL}/api/user/change-password`, data);
      const updatedUser = response.data?.user;
      if (updatedUser) {
        set({ authUser: updatedUser });
        localStorage.setItem("authUser", JSON.stringify(updatedUser));
      }
      toast.success(response.data?.message || "Password changed successfully");
      return { success: true, user: updatedUser };
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to change password");
      return { success: false, message: error.response?.data?.message };
    }
  },
}));
