import { createTRPCReact } from "@trpc/react-query";
import { ServerRouter } from "@repo/core/client";

export const trpc = createTRPCReact<ServerRouter>();
