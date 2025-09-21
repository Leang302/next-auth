import { HttpStatus } from "./enum";

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  status: HttpStatus;
  payload: T;
  timestamps: string;
}
