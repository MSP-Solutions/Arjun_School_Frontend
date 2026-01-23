 export function decodeJWT(token: string): any | null {
  try {
    const base64Url = token.split(".")[1]; // Get the payload part
    const base64 = Buffer.from(base64Url, "base64").toString("utf-8"); // changed: Using Buffer for better base64 decoding
    return JSON.parse(base64);
  } catch (error) {
    console.error("Failed to decode JWT:", error);
    return null;
  }
}
