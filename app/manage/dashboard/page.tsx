import accountApiRequest from "@/app/apiRequests/account";
import { cookies } from "next/headers";

export default async function Dashboard() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;
  const result = await accountApiRequest.sMe({ accessToken: accessToken! });

  return <div>Dashboard {result.payload.data.name}</div>;
}
