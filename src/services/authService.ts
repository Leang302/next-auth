import { UserLogin, AuthToken } from "@/types";
import { apiRequest } from "./api";
import { ApiResponse } from "@/types/model";
export const signInService = async (request: UserLogin) => {
  const user = {
    email: request.email,
    password: request.password,
  };

  // Call apiRequest with the full response type
  const response = await apiRequest<ApiResponse<AuthToken>>("/auths/login", {
    method: "POST",
    body: user,
  });
  return {
    id: String(request.email),
    accessToken: response.payload.token,
    refreshToken: response.payload.refreshToken ?? "",
  };
};
