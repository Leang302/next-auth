import { getUserProfileService } from "@/services/ProfileService";
import { User } from "next-auth";
import React from "react";

export default async function page() {
  const response = await getUserProfileService();
  const user = response?.payload;
  if (!response?.success) {
  }
  return (
    <div>
      <p>{user?.id}</p>
      <p>{user?.email}</p>
      <p>{user?.username}</p>
      <p>{user?.firstName}</p>
      <p>{user?.lastName}</p>
    </div>
  );
}
