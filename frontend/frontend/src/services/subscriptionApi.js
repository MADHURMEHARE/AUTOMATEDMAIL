import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

export const createSubscription = (data) =>
  API.post("/subscriptions", data);

export const getSubscriptions = () =>
  API.get("/subscriptions");
