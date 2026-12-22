import { create } from "zustand";
import axios from "axios";

axios.defaults.withCredentials = true;

const BASE_URL = (
  import.meta.env.VITE_BACKEND_URL !== undefined
    ? import.meta.env.VITE_BACKEND_URL
    : "http://localhost:5000"
).trim();

export const useRegisterStore = create((set, get) => ({
  register: JSON.parse(localStorage.getItem("register")) || null,
  fields: null,
  entries: null,
  totalEntries: 0,
  totalPages: 1,
  currentPage: 1,

  getAllRegister: async () => {
    set({ register: null });
    const response = await axios.get(`${BASE_URL}/api/register`);
    set({ register: response.data });
    localStorage.setItem("register", JSON.stringify(response.data));
  },

  CreateRegister: async (registerName, startLetterNumber = 1) => {
    set({ register: null });
    const response = await axios.post(`${BASE_URL}/api/register/create`, {
      registerName,
      startLetterNumber,
    });
    set({ register: response.data.register });
    localStorage.setItem("register", JSON.stringify(response.data.register));
    return response.data.register;
  },

  FieldSet: async (registerId, fields) => {
    set({ register: null });
    const response = await axios.post(`${BASE_URL}/api/register/${registerId}/fields`, {
      fields,
    });
    set({ register: response.data.register });
    return response.data.register;
  },

  getFields: async (registerId) => {
    set({ fields: null });
    const response = await axios.get(`${BASE_URL}/api/register/${registerId}/fields`);
    set({ fields: response.data });
  },

  updateLetterNumber: async (registerId, startLetterNumber) => {
    const response = await axios.patch(`${BASE_URL}/api/register/${registerId}/letter-number`, {
      startLetterNumber,
    });
    const currentFields = get().fields;
    if (currentFields) {
      set({
        fields: {
          ...currentFields,
          startLetterNumber: response.data.startLetterNumber,
          nextLetterNumber: response.data.nextLetterNumber,
        },
      });
    }
    return response.data;
  },

  getEntries: async (registerId, { page = 1, limit = 20, date = "" } = {}) => {
    const params = new URLSearchParams();
    params.set("page", page);
    params.set("limit", limit);
    if (date) params.set("date", date);

    const response = await axios.get(
      `${BASE_URL}/api/register/${registerId}/entries?${params.toString()}`
    );
    const { entries, totalEntries, totalPages, currentPage } = response.data;
    set({ entries, totalEntries, totalPages, currentPage });
  },

  getEntriesForExport: async (registerId, date = "") => {
    const params = date ? `?date=${date}` : "";
    const response = await axios.get(
      `${BASE_URL}/api/register/${registerId}/entries/all${params}`
    );
    return response.data;
  },

  addEntry: async (registerId, data, date = "") => {
    const response = await axios.post(`${BASE_URL}/api/register/${registerId}/entries`, {
      data,
    });
    const nextLetter = response.data?.nextLetterNumber ?? response.data?.nextSerialNumber;
    const currentFields = get().fields;
    if (currentFields && nextLetter !== undefined) {
      set({
        fields: {
          ...currentFields,
          nextLetterNumber: nextLetter,
        },
      });
    }
    await get().getEntries(registerId, { page: 1, date });
    return response.data;
  },

  deleteEntry: async (entryId, registerId) => {
    await axios.delete(`${BASE_URL}/api/register/entries/${entryId}`);
    const { currentPage } = get();
    await get().getEntries(registerId, { page: currentPage });
  },

  deleteRegister: async (registerId) => {
    await axios.delete(`${BASE_URL}/api/register/${registerId}`);
    const updated = await axios.get(`${BASE_URL}/api/register`);
    set({ register: updated.data });
    localStorage.setItem("register", JSON.stringify(updated.data));
  },
}));
