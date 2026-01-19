import express from "express"
import { getBusDetails, searchBus } from "../controllers/bus.js";

const router =express.Router();

router.post("/search",searchBus);
router.get("/:budId",getBusDetails);
export default router;