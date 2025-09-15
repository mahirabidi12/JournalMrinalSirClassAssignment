import express from "express";
import protect from "../midllewares/authMidlleware.js";
import { getAllPost, postEntry } from "../controllers/postControllers.js";
import { deletePost } from "../controllers/postControllers.js";
import { patchPost } from "../controllers/postControllers.js";

const router = express.Router();

router.post("/entries", protect, postEntry);

router.get("/entries", protect, getAllPost);

router.delete("/entries/:id", protect, deletePost);

router.patch("/entries/:id", protect, patchPost);

export default router;