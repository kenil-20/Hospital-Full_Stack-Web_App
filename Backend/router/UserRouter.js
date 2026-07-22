import express from "express";
import {
  addNewAdmin,
  addNewDoctor,
  getAllDoctors,
  getUserDetails,
  login,
  logOutAdmin,
  logOutPatient,
  patientRegister,
  updateUserProfile,
  updateUserPassword,
  deleteUserAccount,
} from "../controller/UserController.js";
import {
  isAdminAuthenticated,
  isPatientAuthenticated,
} from "../middlewares/Auth.js";

const router = express.Router();

// Public Routes
router.post("/patient/register", patientRegister);
router.post("/login", login);

// Admin Routes (Protected)
router.post("/admin/addnew", isAdminAuthenticated, addNewAdmin);
router.get("/admin/me", isAdminAuthenticated, getUserDetails);
router.get("/admin/logout", isAdminAuthenticated, logOutAdmin);

// Patient Routes (Protected)
router.get("/patient/me", isPatientAuthenticated, getUserDetails);
router.get("/patient/logout", isPatientAuthenticated, logOutPatient);

// Doctor Routes (Protected)
router.post("/doctor/addnew", isAdminAuthenticated, addNewDoctor);
router.get("/docters", getAllDoctors);

// ========== PROFILE ROUTES (Protected) ==========
router.put("/profile/update", isAdminAuthenticated, updateUserProfile);
router.put("/profile/password", isAdminAuthenticated, updateUserPassword);
router.delete("/profile/delete", isAdminAuthenticated, deleteUserAccount);

export default router;
