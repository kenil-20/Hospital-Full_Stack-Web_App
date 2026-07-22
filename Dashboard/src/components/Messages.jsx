import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Context } from "../main";
import { Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MessageSquare,
  Mail,
  Phone,
  User,
  Users,
  Search,
  Clock,
  Sparkles,
  Trash2,
  CheckCircle,
  XCircle,
  Eye,
  EyeOff,
  Filter,
  ChevronDown,
  Calendar,
} from "lucide-react";

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedMessage, setSelectedMessage] = useState(null);
  const { isAuthenticated } = useContext(Context);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:4000/api/v1/message/getall",
          { withCredentials: true },
        );
        setMessages(data.messages);
        setLoading(false);
      } catch (error) {
        console.log(
          error.response?.data?.message || "Failed to fetch messages",
        );
        setLoading(false);
      }
    };
    fetchMessages();
  }, []);

  if (!isAuthenticated) {
    return <Navigate to={"/login"} />;
  }

  const filteredMessages = messages.filter((msg) => {
    const fullName = `${msg.firstName} ${msg.lastName}`.toLowerCase();
    const matchesSearch =
      fullName.includes(searchTerm.toLowerCase()) ||
      msg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.message.toLowerCase().includes(searchTerm.toLowerCase());

    if (filter === "all") return matchesSearch;
    if (filter === "read") return matchesSearch && msg.isRead;
    if (filter === "unread") return matchesSearch && !msg.isRead;
    return matchesSearch;
  });

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:4000/api/v1/message/delete/${id}`, {
        withCredentials: true,
      });
      toast.success("Message deleted successfully");
      setMessages(messages.filter((msg) => msg._id !== id));
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete message");
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 sm:p-6 lg:p-8"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-5 bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            <span className="gradient-text">Messages</span>
          </h1>
          <p className="text-gray-500 mt-1">
            Manage and view all patient messages
          </p>
        </div>
        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search messages..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="pl-9 pr-8 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none transition-all"
            >
              <option value="all">All Messages</option>
              <option value="unread">Unread</option>
              <option value="read">Read</option>
            </select>
            <ChevronDown className="absolute right-3 top-3 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Messages</p>
              <p className="text-xl font-bold text-gray-800">
                {messages.length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Unread</p>
              <p className="text-xl font-bold text-gray-800">
                {messages.filter((m) => !m.isRead).length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Read</p>
              <p className="text-xl font-bold text-gray-800">
                {messages.filter((m) => m.isRead).length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
        {loading ? (
          // Loading skeleton
          [...Array(4)].map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 animate-pulse"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gray-200"></div>
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
              <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-5/6"></div>
            </div>
          ))
        ) : filteredMessages.length > 0 ? (
          filteredMessages.map((msg, index) => (
            <motion.div
              key={msg._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border ${
                msg.isRead
                  ? "border-gray-100"
                  : "border-primary-200 shadow-primary-100/30"
              } hover:scale-[1.01]`}
            >
              {/* Status Bar */}
              <div
                className={`h-1.5 ${msg.isRead ? "bg-gray-300" : "bg-gradient-to-r from-primary-500 to-secondary-600"}`}
              ></div>

              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center flex-shrink-0">
                      <span className="text-lg font-bold text-primary-600">
                        {msg.firstName?.charAt(0)}
                        {msg.lastName?.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        {msg.firstName} {msg.lastName}
                      </h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                            msg.isRead
                              ? "bg-gray-100 text-gray-600"
                              : "bg-primary-100 text-primary-800"
                          }`}
                        >
                          {msg.isRead ? (
                            <>
                              <CheckCircle className="w-3 h-3" />
                              Read
                            </>
                          ) : (
                            <>
                              <Clock className="w-3 h-3" />
                              Unread
                            </>
                          )}
                        </span>
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {formatDate(msg.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(msg._id)}
                    className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all duration-200 opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Contact Info */}
                <div className="flex flex-wrap gap-3 mb-3">
                  <div className="flex items-center gap-1.5 text-sm text-gray-500">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <span>{msg.email}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-gray-500">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span>{msg.phone}</span>
                  </div>
                </div>

                {/* Message */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    "{msg.message}"
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                  <button
                    onClick={() =>
                      setSelectedMessage(
                        selectedMessage === msg._id ? null : msg._id,
                      )
                    }
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
                  >
                    {selectedMessage === msg._id ? (
                      <>
                        Hide Details <EyeOff className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        View Details <Eye className="w-4 h-4" />
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => handleDelete(msg._id)}
                    className="text-sm text-red-600 hover:text-red-700 font-medium flex items-center gap-1"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </div>

                {/* Expanded Details */}
                {selectedMessage === msg._id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 pt-4 border-t border-gray-100"
                  >
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <p className="text-gray-500">First Name</p>
                        <p className="font-medium text-gray-800">
                          {msg.firstName}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500">Last Name</p>
                        <p className="font-medium text-gray-800">
                          {msg.lastName}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500">Email</p>
                        <p className="font-medium text-gray-800">{msg.email}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Phone</p>
                        <p className="font-medium text-gray-800">{msg.phone}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-gray-500">Full Message</p>
                        <p className="font-medium text-gray-800 bg-gray-50 p-2 rounded-lg mt-1">
                          {msg.message}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))
        ) : (
          // Empty State
          <div className="col-span-full">
            <div className="text-center py-16 bg-white rounded-2xl shadow-lg border border-gray-100">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                No Messages Found
              </h3>
              <p className="text-gray-500">
                {searchTerm
                  ? `No messages matching "${searchTerm}"`
                  : "No messages available"}
              </p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Messages;
