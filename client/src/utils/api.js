import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

export const fetchProfile = (username) => {
  return API.get(`/api/profile/${username}`);
};