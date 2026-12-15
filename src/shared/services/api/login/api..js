import { apiHandler } from "../api";
import { TokenStorage } from "../tokenStorage";

export function login({ username, password }) {
  try {
    const response = apiHandler.post("/api/v1/auth/login", {
      username,
      password,
    });
    const data = response?.data;

    if (data.accessToken) TokenStorage.setAccessToken(data.accessToken);
  } catch {}
  return;
}
