import { createCookieSessionStorage } from "react-router";

import env from "@/env";

type SessionData = {
  userId?: number;
  cartId?: number;
};

type SessionFlashData = {
  message?: string;
};

const isProduction = env["NODE_ENV"] === "production";

const { getSession, commitSession, destroySession } =
  createCookieSessionStorage<SessionData, SessionFlashData>({
    cookie: {
      name: env.SESSION_NAME,
      secrets: [env.SESSION_SECRET],
      maxAge: env.SESSION_MAX_AGE_HOURS * 60 * 60 * 1000,
      httpOnly: true,
      sameSite: isProduction ? "strict" : "lax",
      secure: isProduction,
    },
  });

export { getSession, commitSession, destroySession };
