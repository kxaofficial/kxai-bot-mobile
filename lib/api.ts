export const API_URL = "https://doable-api-txk1.onrender.com";

async function post(path: string, body: unknown): Promise<any> {
  const res = await fetch(API_URL + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok) {
    const details = data && data.details ? Object.values(data.details).flat().join(" ") : "";
    throw new Error(details || data.message || data.error || "Request failed (" + res.status + ")");
  }
  return data;
}

export const login = (email: string, password: string) => post("/auth/login", { email, password });
export const register = (displayName: string, email: string, password: string) =>
  post("/auth/register", { displayName, email, password });
export const refresh = (refreshToken: string) => post("/auth/refresh", { refreshToken });
export const logout = (refreshToken?: string) => post("/auth/logout", { refreshToken }).catch(() => null);

export async function me(accessToken: string): Promise<any> {
  const res = await fetch(API_URL + "/auth/me", { headers: { Authorization: "Bearer " + accessToken } });
  if (!res.ok) return null;
  const data: any = await res.json();
  return data.user;
}
