import { initTRPC } from "@trpc/server";
import { OpenApiMeta } from "trpc-to-openapi";
import type { CookieOptions } from "express";
import type { CreateExpressContextOptions } from "@trpc/server/adapters/express";

import {
    setCookie as setCookieUtil,
    getCookie as getCookieUtil,
    clearCookie as clearCookieUtil,
} from "./utils";

import { verifyAndDecodeUserToken } from "./modules/auth";

// ── Context ──────────────────────────────────────────────────────────

export interface TRPCCtxUser {
    id: string;
}

export interface TRPCContext {
    setCookie: (name: string, value: string, opts: CookieOptions) => void;
    getCookie: (name: string) => string | undefined;
    clearCookie: (name: string) => void;
    user?: TRPCCtxUser;
}

export async function createContext({ req, res }: CreateExpressContextOptions) {
    const ctx: TRPCContext = {
        setCookie(name: string, value: string, opts: CookieOptions) {
            return setCookieUtil(res, name, value, opts);
        },
        getCookie(name: string) {
            return getCookieUtil(req, name);
        },
        clearCookie(name: string) {
            return clearCookieUtil(res, name);
        },
        user: undefined,
    };

    return ctx;
}

export type Context = Awaited<ReturnType<typeof createContext>>;

// ── tRPC init ────────────────────────────────────────────────────────

export const tRPCContext = initTRPC.meta<OpenApiMeta>().context<typeof createContext>().create({});

export const router = tRPCContext.router;

export const publicProcedure = tRPCContext.procedure;

export const authenticatedProcedure = tRPCContext.procedure.use(async (options) => {
    const { ctx } = options;

    const userToken = ctx.getCookie("token");
    if (!userToken) throw new Error("User is not logged in");

    const { id } = await verifyAndDecodeUserToken(userToken);

    return options.next({
        ctx: {
            ...ctx,
            user: { id },
        },
    });
});
