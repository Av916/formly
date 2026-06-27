import type { Request, Response, CookieOptions } from "express";

export function setCookie(res: Response, name: string, value: string, opts: CookieOptions) {
    res.cookie(name, value, opts);
}

export function getCookie(req: Request, name: string): string | undefined {
    return req.cookies?.[name];
}

export function clearCookie(res: Response, name: string) {
    res.clearCookie(name);
}

export function generatePath(base: string) {
    return function (path: string): `/${string}` {
        const cleanBase = base.replace(/^\/+|\/+$/g, "");
        const cleanPath = path.replace(/^\/+|\/+$/g, "");
        return `/${[cleanBase, cleanPath].filter(Boolean).join("/")}`;
    };
}
