import {Router} from "express";

import {checkApiHealth, checkDbHealth} from "../controllers/health.controller";

const router = Router();

router.get("/",checkApiHealth);
router.get("/db",checkDbHealth);

export default router;
