import express from "express";
import {
  deleteAppointment,
  getAllAppointment,
  postAppointment,
  updateAppointmentStatus,
} from "../controller/AppointmentControler.js";
import {
  isAdminAuthenticated,
  isPatientAuthenticated,
} from "../middlewares/Auth.js";

const router = express.Router();

router.post("/post", isPatientAuthenticated, postAppointment);
router.get("/getAll", isAdminAuthenticated, getAllAppointment);
router.put("/update/:id", isAdminAuthenticated, updateAppointmentStatus);
router.delete("/delete/:id", isAdminAuthenticated, deleteAppointment);
export default router;
