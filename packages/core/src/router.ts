import { router } from "./trpc";

import { healthRouter } from "./modules/health/health.router";

export const serverRouter = router({
    health: healthRouter,
});

export type ServerRouter = typeof serverRouter;
