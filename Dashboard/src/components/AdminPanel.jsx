import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaVideo,
  FaImages,
  FaTrash,
  FaEdit,
  FaPlus,
  FaUpload,
} from "react-icons/fa";
import axios from "axios";
import { toast } from "react-hot-toast";

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState("videos");
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "general",
    videoUrl: "",
    beforeImage: null,
    afterImage: null,
  });

  useEffect(() => {
    fetchMedia();
  }, [activeTab]);

  const fetchMedia = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/v1/media/all-media?type=${activeTab === "videos" ? "video" : "before-after"}`,
      );
      setMedia(response.data.media);
    } catch (error) {
      toast.error("Failed to fetch media");
    }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("title", formData.title);
      formDataToSend.append("description", formData.description);
      formDataToSend.append("category", formData.category);

      if (activeTab === "videos") {
        formDataToSend.append("videoUrl", formData.videoUrl);
        await axios.post(
          `${import.meta.env.VITE_API_URL}/api/v1/media/upload-video`,
          formDataToSend,
          {
            headers: { "Content-Type": "multipart/form-data" },
            withCredentials: true,
          },
        );
      } else {
        formDataToSend.append("beforeImage", formData.beforeImage);
        formDataToSend.append("afterImage", formData.afterImage);
        await axios.post(
          `${import.meta.env.VITE_API_URL}/api/v1/media/upload-before-after`,
          formDataToSend,
          {
            headers: { "Content-Type": "multipart/form-data" },
            withCredentials: true,
          },
        );
      }

      toast.success("Uploaded successfully!");
      setShowModal(false);
      setFormData({
        title: "",
        description: "",
        category: "general",
        videoUrl: "",
        beforeImage: null,
        afterImage: null,
      });
      fetchMedia();
    } catch (error) {
      toast.error(error.response?.data?.message || "Upload failed");
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this?")) return;

    try {
      await axios.delete(
        `${import.meta.env.VITE_API_URL}/api/v1/media/media/${id}`,
        {
          withCredentials: true,
        },
      );
      toast.success("Deleted successfully!");
      fetchMedia();
    } catch (error) {
      toast.error("Failed to delete");
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">
            Admin{" "}
            <span className="bg-gradient-to-r from-[#D4AF37] to-[#E0BFB3] bg-clip-text text-transparent">
              Panel
            </span>
          </h1>
          <button
            onClick={() => setShowModal(true)}
            className="px-6 py-3 bg-[#D4AF37] text-white rounded-full font-semibold flex items-center gap-2 hover:shadow-lg transition-all"
          >
            <FaPlus /> Add New
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 bg-white rounded-2xl p-2 shadow-lg">
          <button
            onClick={() => setActiveTab("videos")}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
              activeTab === "videos"
                ? "bg-[#D4AF37] text-white shadow-lg"
                : "hover:bg-[#D4AF37]/10"
            }`}
          >
            <FaVideo className="inline mr-2" /> Videos
          </button>
          <button
            onClick={() => setActiveTab("before-after")}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
              activeTab === "before-after"
                ? "bg-[#D4AF37] text-white shadow-lg"
                : "hover:bg-[#D4AF37]/10"
            }`}
          >
            <FaImages className="inline mr-2" /> Before/After
          </button>
        </div>

        {/* Media Grid */}
        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-[#D4AF37] border-t-transparent mx-auto"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {media.map((item) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
              >
                {item.type === "video" ? (
                  <div className="aspect-video bg-black">
                    <iframe
                      src={item.videoUrl}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="relative aspect-video">
                    <img
                      src={item.afterImage.url}
                      alt="After"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 left-2 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                      Before/After
                    </div>
                  </div>
                )}
                <div className="p-4">
                  <h3 className="font-bold text-lg">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                  <div className="flex justify-between items-center mt-4 pt-4 border-t">
                    <span className="text-xs bg-[#D4AF37]/10 text-[#D4AF37] px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleDelete(item._id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-all"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Add Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <h2 className="text-2xl font-bold mb-6">
              Add New {activeTab === "videos" ? "Video" : "Before/After"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Description
                </label>
                <textarea
                  className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  rows="3"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Category
                </label>
                <select
                  className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                >
                  <option value="general">General</option>
                  <option value="acne">Acne</option>
                  <option value="hair">Hair</option>
                  <option value="anti-aging">Anti-Aging</option>
                  <option value="pigmentation">Pigmentation</option>
                </select>
              </div>

              {activeTab === "videos" ? (
                <div>
                  <label className="block text-sm font-medium mb-2">
                    YouTube Video URL *
                  </label>
                  <input
                    type="url"
                    required
                    placeholder="https://www.youtube.com/embed/..."
                    className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    value={formData.videoUrl}
                    onChange={(e) =>
                      setFormData({ ...formData, videoUrl: e.target.value })
                    }
                  />
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Before Image *
                    </label>
                    <input
                      type="file"
                      required
                      accept="image/*"
                      className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          beforeImage: e.target.files[0],
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      After Image *
                    </label>
                    <input
                      type="file"
                      required
                      accept="image/*"
                      className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          afterImage: e.target.files[0],
                        })
                      }
                    />
                  </div>
                </>
              )}

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3 bg-[#D4AF37] text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50"
                >
                  {loading ? "Uploading..." : "Upload"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 border text-gray-600 rounded-xl font-semibold hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
