export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const NEXT_PUBLIC_AUTH_SERVICE_BASE_URL =
  process.env.NEXT_PUBLIC_AUTH_SERVICE_BASE_URL;

export const defaultHeaders = {
  accept: "application/json",
  "Content-Type": "application/json",
};

export const getAuthHeaders = (token: string) => ({
  ...defaultHeaders,
  authorization: token,
});

export const getAuthHeadersWithCustomAccept = (
  token: string,
  accept: string = "*/*",
) => ({
  accept,
  authorization: token,
  "Content-Type": "application/json",
});
