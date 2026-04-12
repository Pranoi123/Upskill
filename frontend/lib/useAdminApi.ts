"use client";

import { useSession } from "next-auth/react";
import axios from "axios";
import { useCallback } from "react";

const BACKEND_URL = (
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000"
).replace("localhost", "127.0.0.1");

type Session = {
  accessToken?: string;
};

export function useAdminApi() {
  const { data: session } = useSession();
  const token = (session as Session & { user?: unknown })?.accessToken;

  const get = useCallback(
    async <T>(path: string): Promise<T> => {
      const res = await axios.get(`${BACKEND_URL}/api/admin${path}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data as T;
    },
    [token]
  );

  const post = useCallback(
    async <T>(path: string, body: unknown): Promise<T> => {
      const res = await axios.post(`${BACKEND_URL}/api/admin${path}`, body, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data as T;
    },
    [token]
  );

  const patch = useCallback(
    async <T>(path: string, body: unknown): Promise<T> => {
      const res = await axios.patch(`${BACKEND_URL}/api/admin${path}`, body, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data as T;
    },
    [token]
  );

  const del = useCallback(
    async <T>(path: string): Promise<T> => {
      const res = await axios.delete(`${BACKEND_URL}/api/admin${path}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data as T;
    },
    [token]
  );

  return { get, post, patch, del, token };
}
