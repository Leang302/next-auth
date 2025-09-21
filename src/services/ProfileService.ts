import { User } from "@/types";
import { jsonRequest } from "./api";
import { ApiResponse } from "@/types/model";
import { HttpStatus } from "@/types/enum";

export const getUserProfileService = async () => {
  const response = await jsonRequest<ApiResponse<User>>("/profiles", {
    method: "GET",
    body: null,
  });
  if (response.status === HttpStatus.Ok) {
    return {
      success: true,
      payload: response?.payload,
    };
  }
};
