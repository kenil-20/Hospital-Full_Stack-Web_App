import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Context } from "../main";
import axios from "axios";
import { toast } from "react-toastify";
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  UserPlus,
  Stethoscope,
  LogOut,
  Menu,
  X,
  Heart,
  ChevronDown,
  UserCog,
  Sparkles,
  Settings,
  HelpCircle,
  User,
  Video,
  Image,
} from "lucide-react";

const Sidebar = () => {
  const [show, setShow] = useState(false);
  const [isDoctorsOpen, setIsDoctorsOpen] = useState(false);
  const [isMediaOpen, setIsMediaOpen] = useState(false);
  const { isAuthenticated, setIsAuthenticated, admin } = useContext(Context);
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return null;
  }

  const gotoHomePage = () => {
    navigate("/");
    setShow(false);
  };

  const gotoDoctorsPage = () => {
    navigate("/doctors");
    setShow(false);
  };

  const gotoMessagesPage = () => {
    navigate("/messages");
    setShow(false);
  };

  const gotoAddNewDoctor = () => {
    navigate("/doctor/addnew");
    setShow(false);
  };

  const gotoAddNewAdmin = () => {
    navigate("/admin/addnew");
    setShow(false);
  };

  const gotoProfilePage = () => {
    navigate("/profile");
    setShow(false);
  };

  const gotoMediaVideos = () => {
    navigate("/media/videos");
    setShow(false);
  };

  const gotoMediaBeforeAfter = () => {
    navigate("/media/before-after");
    setShow(false);
  };

  const handleLogout = async () => {
    try {
      await axios.get("http://localhost:4000/api/v1/user/admin/logout", {
        withCredentials: true,
      });
      toast.success("Logged out successfully");
      setIsAuthenticated(false);
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Logout failed");
    }
  };

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", onClick: gotoHomePage },
    {
      icon: Stethoscope,
      label: "Doctors",
      subItems: [
        { icon: Users, label: "All Doctors", onClick: gotoDoctorsPage },
        { icon: UserPlus, label: "Add New Doctor", onClick: gotoAddNewDoctor },
      ],
    },
    { icon: UserCog, label: "Add Admin", onClick: gotoAddNewAdmin },
    { icon: MessageSquare, label: "Messages", onClick: gotoMessagesPage },
    {
      icon: Video,
      label: "Media",
      subItems: [
        { icon: Video, label: "Videos", onClick: gotoMediaVideos },
        { icon: Image, label: "Before/After", onClick: gotoMediaBeforeAfter },
      ],
    },
  ];

  return (
    <>
      <button
        onClick={() => setShow(!show)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2.5 bg-gradient-to-br from-primary-500 to-secondary-600 rounded-xl shadow-lg shadow-primary-500/30 hover:shadow-primary-600/40 transition-all duration-300"
      >
        {show ? (
          <X className="w-5 h-5 text-white" />
        ) : (
          <Menu className="w-5 h-5 text-white" />
        )}
      </button>

      <div
        className={`fixed top-0 left-0 h-full w-[280px] bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 shadow-2xl z-40 transition-all duration-300 ${
          show ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-white/10">
            <div
              className="flex items-center gap-3 cursor-pointer group"
              onClick={gotoHomePage}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30 group-hover:scale-110 transition-transform duration-300">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">MedConnect</span>
                <p className="text-xs text-gray-400">Admin Panel</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto p-4 space-y-1">
            {menuItems.map((item, index) => (
              <div key={index}>
                {item.subItems ? (
                  <div>
                    <button
                      onClick={() => {
                        if (item.label === "Doctors") {
                          setIsDoctorsOpen(!isDoctorsOpen);
                        } else if (item.label === "Media") {
                          setIsMediaOpen(!isMediaOpen);
                        }
                      }}
                      className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200 group"
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="w-5 h-5 group-hover:text-primary-400 transition-colors" />
                        <span className="font-medium">{item.label}</span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          (item.label === "Doctors" && isDoctorsOpen) ||
                          (item.label === "Media" && isMediaOpen)
                            ? "rotate-180"
                            : ""
                        }`}
                      />
                    </button>

                    {((item.label === "Doctors" && isDoctorsOpen) ||
                      (item.label === "Media" && isMediaOpen)) && (
                      <div className="ml-6 mt-1 space-y-1 border-l-2 border-white/10 pl-3">
                        {item.subItems.map((sub, idx) => (
                          <button
                            key={idx}
                            onClick={sub.onClick}
                            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200 group"
                          >
                            <sub.icon className="w-4 h-4 group-hover:text-primary-400 transition-colors" />
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    onClick={item.onClick}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200 group"
                  >
                    <item.icon className="w-5 h-5 group-hover:text-primary-400 transition-colors" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                )}
              </div>
            ))}

            <div className="border-t border-white/10 my-4"></div>

            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200 group">
              <Settings className="w-5 h-5 group-hover:text-primary-400 transition-colors" />
              <span className="font-medium">Settings</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200 group">
              <HelpCircle className="w-5 h-5 group-hover:text-primary-400 transition-colors" />
              <span className="font-medium">Help</span>
            </button>
          </nav>

          <div className="p-4 border-t border-white/10">
            <button
              onClick={gotoProfilePage}
              className="w-full flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-200 group"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-primary-500/30 group-hover:scale-110 transition-transform duration-300">
                {admin?.firstName?.charAt(0) || "A"}
                {admin?.lastName?.charAt(0) || ""}
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-sm font-medium text-white truncate">
                  {admin?.firstName || "Admin"} {admin?.lastName || "User"}
                </p>
                <p className="text-xs text-gray-400 truncate">
                  {admin?.email || "admin@medconnect.com"}
                </p>
              </div>
              <Sparkles className="w-4 h-4 text-primary-400 group-hover:rotate-12 transition-transform duration-300" />
            </button>

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 mt-2 rounded-xl text-red-400 hover:text-white hover:bg-red-500/20 transition-all duration-200 group"
            >
              <LogOut className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {show && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setShow(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
