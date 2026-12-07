import { API_URL } from "../constants/config";
import { loadSession, saveSession, clearSession } from "./session";
import { refresh } from "./api";

export const NO_SESSION = "NO_SESSION";
export const OFFLINE = "You appear to be offline. Pull down to retry.";

async function call(path: string, token: string): Promise<Response> {
  try {
    return await fetch(API_URL + path, { headers: { Authorization: "Bearer " + token } });
  } catch {
    throw new Error(OFFLINE);
  }
}

export async function authGet(path: string): Promise<any> {
  let sess = await loadSession();
  if (!sess || !sess.tokens) throw new Error(NO_SESSION);
  let res = await call(path, sess.tokens.accessToken);
  if (res.status === 401) {
    let r: any;
    try {
      r = await refresh(sess.tokens.refreshToken);
    } catch (e: any) {
      if (e instanceof TypeError) throw new Error(OFFLINE);
      await clearSession();
      throw new Error(NO_SESSION);
    }
    if (!r || !r.tokens) {
      await clearSession();
      throw new Error(NO_SESSION);
    }
    sess = { user: r.user || sess.user, tokens: r.tokens };
    await saveSession(sess);
    res = await call(path, sess.tokens.accessToken);
    if (res.status === 401) {
      await clearSession();
      throw new Error(NO_SESSION);
    }
  }
  if (!res.ok) throw new Error("Request failed (" + res.status + ")");
  return res.json();
}

export async function getUser(): Promise<any> {
  const data = await authGet("/auth/me");
  const sess = await loadSession();
  if (data && data.user && sess) await saveSession({ ...sess, user: data.user });
  return data ? data.user : null;
}

export async function getProjects(): Promise<{ list: any[]; total: number }> {
  const data = await authGet("/projects?pageSize=20");
  const list: any[] = Array.isArray(data && data.data) ? data.data : [];
  const stamp = (p: any) => Date.parse(p.createdAt || p.created_at || p.updatedAt || "") || 0;
  list.sort((a, b) => stamp(b) - stamp(a));
  const total = data && data.pagination && typeof data.pagination.total === "number" ? data.pagination.total : list.length;
  return { list, total };
}

export function projectName(p: any): string {
  return String(p.name || p.title || p.id || "Untitled");
}
