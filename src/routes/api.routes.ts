import { Router } from "express";
import { issuesRouter } from "./issues.routes";
import { usersRouter } from "./users.routes";
import { commentsRouter } from "./comments.route";
import { issueHistoryRouter } from "./statushistory.router";
import { authRouter } from "./auth.routes";
import { authMiddleware } from "../middleware/auth.middleware";

const apiRouter = Router();

apiRouter.use("/v1/auth", authRouter);
apiRouter.use("/v1/users", usersRouter);
apiRouter.use("/v1/issues", authMiddleware, issuesRouter);
apiRouter.use("/v1/comments", authMiddleware, commentsRouter);
apiRouter.use("/v1/status-history", authMiddleware, issueHistoryRouter);

export { apiRouter };
