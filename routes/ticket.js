import express from "express"
import { bookTicket, getUserATickets } from "../controllers/ticket.js";
import {verifyToken} from "../middleware/verify.js"

const router=express.Router();
router.post("/book",verifyToken, bookTicket);
router.get("/my-tickets",verifyToken,getUserATickets)

export default router;
