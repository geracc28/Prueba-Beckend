import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import {
    createLocation,
    listLocations,
    getLocations,
    updateLocation,
    deleteLocation
} from "../controllers/locations.controller";

const router = Router();
router.use(requireAuth);

router.post("/", createLocation);
router.get("/", listLocations);
router.get("/:id", getLocations);
router.put("/:id", updateLocation);
router.delete("/:id", deleteLocation);

export default router;