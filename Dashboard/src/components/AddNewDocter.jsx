import React, { useContext, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Context } from "../main";
import axios from "axios";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  Lock,
  Calendar,
  UserPlus,
  Stethoscope,
  Heart,
  ArrowRight,
  Upload,
  X,
  Briefcase,
  GraduationCap, // Added for qualification
} from "lucide-react";

const AddNewDoctor = () => {
  const { isAuthenticated, setIsAuthenticated } = useContext(Context);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [qualification, setQualification] = useState(""); // Changed from nic
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [password, setPassword] = useState("");
  const [doctorDepartment, setDoctorDepartment] = useState("");
  const [docAvatar, setDocAvatar] = useState(null);
  const [docAvatarPreview, setDocAvatarPreview] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigateTo = useNavigate();

  const departmentsArray = [
    "Pediatrics",
    "Orthopedics",
    "Cardiology",
    "Neurology",
    "Oncology",
    "Radiology",
    "Physical Therapy",
    "Dermatology",
    "ENT",
  ];

  const qualificationsArray = [
    "MBBS",
    "MD",
    "MS",
    "DM",
    "MCh",
    "DNB",
    "MBBS, MD",
    "MBBS, MS",
    "PhD in Medicine",
  ];

  const handleAvatar = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        setDocAvatarPreview(reader.result);
        setDocAvatar(file);
      };
    }
  };

  const handleRemoveAvatar = () => {
    setDocAvatarPreview("");
    setDocAvatar(null);
    document.getElementById("avatarInput").value = "";
  };

  const handleAddNewDoctor = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("firstName", firstName);
      formData.append("lastName", lastName);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("password", password);
      formData.append("qualification", qualification); // Changed from nic
      formData.append("dob", dob);
      formData.append("gender", gender);
      formData.append("doctorDepartment", doctorDepartment);

      if (docAvatar) {
        formData.append("docAvatar", docAvatar);
      }

      const response = await axios.post(
        "http://localhost:4000/api/v1/user/doctor/addnew",
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        },
      );

      toast.success(response.data.message);
      setIsAuthenticated(true);
      navigateTo("/doctors");

      // Reset form
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      setQualification(""); // Changed from nic
      setDob("");
      setGender("");
      setPassword("");
      setDoctorDepartment("");
      setDocAvatar(null);
      setDocAvatarPreview("");
    } catch (error) {
      console.error("Error adding doctor:", error);
      toast.error(error.response?.data?.message || "Failed to add doctor");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthenticated) {
    return <Navigate to={"/login"} />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto"
    >
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-600 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/30">
          <UserPlus className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            <span className="gradient-text">Add New Doctor</span>
          </h1>
          <p className="text-gray-500 text-sm">
            Register a new doctor to the system
          </p>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-6 sm:p-8 border border-gray-100">
        <form onSubmit={handleAddNewDoctor}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left - Avatar Upload */}
            <div className="lg:col-span-1">
              <div className="flex flex-col items-center">
                <div className="relative group">
                  <div className="w-48 h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-primary-50 to-secondary-50 border-2 border-dashed border-gray-300 group-hover:border-primary-400 transition-all duration-300 flex items-center justify-center">
                    {docAvatarPreview ? (
                      <img
                        src={docAvatarPreview}
                        alt="Doctor Avatar"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-center p-4">
                        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-500">Upload Photo</p>
                      </div>
                    )}
                  </div>
                  {docAvatarPreview && (
                    <button
                      type="button"
                      onClick={handleRemoveAvatar}
                      className="absolute -top-2 -right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-lg"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <div className="mt-4 w-full">
                  <label className="block">
                    <span className="sr-only">Choose avatar</span>
                    <input
                      id="avatarInput"
                      type="file"
                      accept="image/*"
                      onChange={handleAvatar}
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-medium file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100 transition-colors cursor-pointer"
                    />
                  </label>
                  <p className="text-xs text-gray-400 mt-2">
                    JPG, PNG, SVG accepted. Max 2MB.
                  </p>
                </div>
              </div>
            </div>

            {/* Right - Form Fields */}
            <div className="lg:col-span-2 space-y-4">
              {/* Name Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative">
                  <User className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="First Name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="input-field pl-10"
                    required
                  />
                </div>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="input-field pl-10"
                    required
                  />
                </div>
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-field pl-10"
                    required
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <input
                    type="tel"
                    placeholder="Mobile Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="input-field pl-10"
                    required
                  />
                </div>
              </div>

              {/* Qualification & DOB */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative">
                  <GraduationCap className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <select
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    className="input-field pl-10 appearance-none"
                    required
                  >
                    <option value="">Select Qualification</option>
                    {qualificationsArray.map((qual, index) => (
                      <option value={qual} key={index}>
                        {qual}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    placeholder="Date of Birth"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="input-field pl-10"
                    required
                  />
                </div>
              </div>

              {/* Gender & Department */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative">
                  <User className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="input-field pl-10 appearance-none"
                    required
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
                <div className="relative">
                  <Stethoscope className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <select
                    value={doctorDepartment}
                    onChange={(e) => setDoctorDepartment(e.target.value)}
                    className="input-field pl-10 appearance-none"
                    required
                  >
                    <option value="">Select Department</option>
                    {departmentsArray.map((depart, index) => (
                      <option value={depart} key={index}>
                        {depart}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Password */}
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  placeholder="Password (min 6 characters)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-10"
                  required
                  minLength={6}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary w-full text-base py-3.5 mt-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Registering Doctor...
                  </>
                ) : (
                  <>
                    <UserPlus className="w-5 h-5" />
                    Register New Doctor
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </motion.div>
  );
};

export default AddNewDoctor;
