/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useLogoutMutation } from "@/app/querries/useAuth";
import { useAppContext } from "@/components/app-provider";
import {
  getAccessTokenFromLocalStorage,
  getRefreshTokenFromLocalStorage,
} from "@/lib/utils";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
export default function LogoutPage() {
  const { mutateAsync } = useLogoutMutation();
  const router = useRouter();
  const searchParams = useSearchParams();
  const refreshToken = searchParams.get("refreshToken");
  const accessToken = searchParams.get("accessToken");
  const { setRole } = useAppContext();
  const ref = useRef<any>(null);
  useEffect(() => {
    if (
      ref.current ||
      (refreshToken && refreshToken !== getRefreshTokenFromLocalStorage()) ||
      (accessToken && accessToken !== getAccessTokenFromLocalStorage())
    )
      return;
    ref.current = mutateAsync;
    mutateAsync().then(() => {
      setTimeout(() => {
        ref.current = null;
      }, 10000);
      setRole(undefined);
      router.push("/login");
    });
  }, [mutateAsync, router, refreshToken, accessToken, setRole]);
  return <div>LogoutPage</div>;
}
