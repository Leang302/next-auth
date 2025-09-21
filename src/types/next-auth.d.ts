import { DefaultSession } from "next-auth";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
  interface User {
    accessToken?: String;
    refreshToken?: String;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: String;
    refreshToken?: String;
  }
}
