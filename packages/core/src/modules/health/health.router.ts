import { publicProcedure, router } from "../../trpc";

export const healthRouter = router({
    gethealth: publicProcedure.query(() => {
        return {
            message: "healthly",
        };
    }),
});
