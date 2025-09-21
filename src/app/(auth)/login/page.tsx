//app/(auth)/login/page.tsx
import { auth } from "@/auth";
import { LoginComponent } from "../_components/LoginComponent";
import { redirect } from "next/navigation";

const page = async () => {
  const session = await auth();
  if (session) {
    redirect("/");
  }
  return (
    <div>
      <LoginComponent />
    </div>
  );
};
export default page;
