import { Router, type IRouter } from "express";
import healthRouter from "./health";
import leadsRouter from "./leads";
import storageRouter from "./storage";

const router: IRouter = Router();

router.use(healthRouter);
router.use(leadsRouter);
router.use(storageRouter);

export default router;
