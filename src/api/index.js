import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = token.startsWith("Bearer ")
      ? token
      : `Bearer ${token}`;
  }

  if (config.data instanceof FormData) {
    delete config.headers["Content-Type"];
  } else {
    config.headers["Content-Type"] = "application/json";
  }
  return config;
});

export const authServices = {
  registration: async (userData) => {
    const res = await api.post("/auth/registration", userData);
    return res.data;
  },
  emailvariefication: async (email, otp) => {
    const res = await api.post("/auth/emailvariefication", { email, otp });
    return res.data;
  },
  resentOtp: async (email) => {
    const res = await api.post("/auth/resentotp", { email });
    return res.data;
  },
  login: async (userData) => {
    const res = await api.post("/auth/login", userData);
    if (res.data.acces_token) {
      localStorage.setItem("token", res.data.acces_token);
      localStorage.setItem("loggedUser", JSON.stringify(res.data.user));
    }
    return res.data;
  },
  update: async (formData) => {
    const res = await api.post("/auth/profileupdate", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res.data;
  },
  forgetpassword: async (email) => {
    const res = await api.post("/auth/forgetpassword", { email });
    return res.data;
  },
  resetpassword: async (randomString, email, password) => {
    const res = await api.post(
      `/auth/resetpassword/${randomString}?email=${email}`,
      { password }
    );
    return res.data;
  },
};
export const categorySercice = {
  createCategory: async (formData) => {
    const res = await api.post("/category/createcategory", formData);
    return res;
  },
};              
