"use server";

import { cookies } from "next/headers";
import { decodeJWT } from "./decodejwt";
import { UserDetails } from "@/types/userDetails";

export interface UserTokenData {
  token: string;
  email: string;
  role: string;
}

/**
 * Get user token from cookies
 */
export async function getTokenFromCookies(): Promise<UserTokenData | null> {
  const cookieStore = await cookies();
  const userToken = cookieStore.get("school-DBMTJLFB")?.value;

  if (!userToken) return null;

  try {
    const parsed: UserTokenData = JSON.parse(userToken);
    return parsed;
  } catch (error) {
    console.error("Failed to parse user token:", error);
    return null;
  }
}

/**
 * Get decoded user details from cookie JWT
 */
export async function getUserFromCookies(): Promise<UserDetails | null> {
  const tokenData = await getTokenFromCookies();
  if (!tokenData?.token) return null;

  try {
    return decodeJWT(tokenData.token);
  } catch (error) {
    console.error("Failed to decode JWT:", error);
    return null;
  }
}

/**
 * Set user cookie (token + email + role)
 */
export async function setUserCookie(data: UserTokenData) {
  const cookieStore = await cookies();
  const isProduction = process.env.NODE_ENV === "production";

  cookieStore.set("school-DBMTJLFB", JSON.stringify(data), {
    path: "/",
    maxAge: 8 * 60 * 60, // 2 hours
    httpOnly: true,
    secure: false,
    // secure: isProduction,
    // sameSite: isProduction ? "strict" : "lax",
    sameSite: "lax", // use 'lax' for non-HTTPS or cross-site requests
    // domain: optional, usually not needed for single domain
  });
}

/**
 * Clear all relevant cookies
 */
export async function clearCookies() {
  const cookieStore = await cookies();
  cookieStore.delete("school-DBMTJLFB");
}
