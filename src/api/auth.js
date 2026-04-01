import axios from "axios";

const API = axios.create({
  baseURL: "https://reqres.in/api",
});

export const loginUser = async (data) => {
  const res = await API.post("/login", data);
  return res.data;
};