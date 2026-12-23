import { Router } from "express";
import photoController from "../controllers/photoController.js";
import auth from "../middleware/auth.js";

const router = Router();

router.get("/photos" , photoController.GetAll)
router.get("/photos/:id" , photoController.GetOne)
router.post("/photos" , auth.authUser , photoController.CreatePhoto)
router.patch("/photos/:id" , auth.authUser , photoController.UpdatePhoto)
router.delete("/photos/:id" , auth.authUser , photoController.DeletePhoto)

export default router;
