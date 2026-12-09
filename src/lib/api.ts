import { ApiResponse, RequestOptions } from "@/types/fiverr";


const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://fiverrnew.cybersoft.edu.vn/api";

const CYBERSOFT_TOKEN = process.env.NEXT_PUBLIC_CYBERSOFT_TOKEN || "";



export async function apiRequest<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<ApiResponse<T>> {
  const {
    method = "GET",
    body,
    userToken,
    revalidate,
    cache = "no-store",
  } = options;

  const headers = new Headers();
  headers.set("Content-Type", "application/json");

  if (CYBERSOFT_TOKEN) {
    headers.set("tokenCybersoft", CYBERSOFT_TOKEN);
  }

  if (userToken) {
    headers.set("token", userToken);
    headers.set("Authorization", `Bearer ${userToken}`);
  }

  const normalizedEndpoint = endpoint.startsWith("/")
    ? endpoint
    : `/${endpoint}`;

  const response = await fetch(`${API_BASE_URL}${normalizedEndpoint}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    ...(revalidate !== undefined ? { next: { revalidate } } : { cache }),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const errorMessage =
      data?.content ||
      data?.message ||
      `Yêu cầu thất bại với mã lỗi ${response.status}`;
    throw new Error(String(errorMessage));
  }

  return data as ApiResponse<T>;
}