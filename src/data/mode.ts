/** Styled (default) and Simple are two looks for the same pages, at the same addresses. */
export type Mode = "simple" | "styled";

export const MODE_COOKIE = "mode";

/** The mode to use for what's saved in the cookie. Styled, unless the visitor has chosen Simple. */
export const modeFrom = (saved?: string): Mode => (saved === "simple" ? "simple" : "styled");

export const isMode = (value: unknown): value is Mode => value === "simple" || value === "styled";

/** Name of the page in the internal /styled folder that's sent when an address doesn't exist. */
export const STYLED_NOT_FOUND = "not-found";

/**
 * The address a visitor sees. src/middleware.ts serves Styled pages from an internal /styled folder,
 * and while the server is drawing one of those, that's the address it reports.
 */
export const publicPath = (path: string) => path.replace(/^\/styled(?=\/|$)/, "") || "/";
