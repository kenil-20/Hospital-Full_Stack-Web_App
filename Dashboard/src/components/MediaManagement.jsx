import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Video,
  Image,
  Trash2,
  Pencil,
  Plus,
  Upload,
  X,
  Search,
  Filter,
  ChevronDown,
  Loader2,
  Eye,
} from "lucide-react";
import axios from "axios";
import { toast } from "react-toastify";

const MediaManagement = () => {
  const [activeTab, setActiveTab] = useState("videos");
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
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
        `http://localhost:4000/api/v1/media/all-media?type=${
          activeTab === "videos" ? "video" : "before-after"
        }`,
        { withCredentials: true },
      );
      setMedia(response.data.media || []);
    } catch (error) {
      console.error("Error fetching media:", error);
      toast.error("Failed to fetch media");
    }
    setLoading(false);
  };

  const convertToEmbedUrl = (url) => {
    if (!url) return url;

    if (url.includes("youtube.com/embed/")) {
      return url;
    }

    if (url.includes("youtu.be/")) {
      const videoId = url.split("youtu.be/")[1]?.split("?")[0];
      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`;
      }
    }

    if (url.includes("watch?v=")) {
      let videoId = url.split("v=")[1];
      if (videoId) {
        const ampersandIndex = videoId.indexOf("&");
        if (ampersandIndex !== -1) {
          videoId = videoId.substring(0, ampersandIndex);
        }
        return `https://www.youtube.com/embed/${videoId}`;
      }
    }

    if (url.includes("youtube.com") || url.includes("youtu.be")) {
      const match = url.match(/(?:v=|embed\/|youtu.be\/)([a-zA-Z0-9_-]{11})/);
      if (match && match[1]) {
        return `https://www.youtube.com/embed/${match[1]}`;
      }
    }

    return url;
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
        const embedUrl = convertToEmbedUrl(formData.videoUrl);

        if (!embedUrl.includes("youtube.com/embed/")) {
          toast.error(
            "Please enter a valid YouTube video URL. Use the embed format: https://www.youtube.com/embed/VIDEO_ID",
          );
          setLoading(false);
          return;
        }

        formDataToSend.append("videoUrl", embedUrl);
        await axios.post(
          "http://localhost:4000/api/v1/media/upload-video",
          formDataToSend,
          { withCredentials: true },
        );
      } else {
        if (formData.beforeImage && formData.afterImage) {
          formDataToSend.append("beforeImage", formData.beforeImage);
          formDataToSend.append("afterImage", formData.afterImage);
          await axios.post(
            "http://localhost:4000/api/v1/media/upload-before-after",
            formDataToSend,
            { withCredentials: true },
          );
        } else {
          toast.error("Please select both before and after images");
          setLoading(false);
          return;
        }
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
      setEditingItem(null);
      fetchMedia();
    } catch (error) {
      toast.error(error.response?.data?.message || "Upload failed");
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this?")) return;

    try {
      await axios.delete(`http://localhost:4000/api/v1/media/media/${id}`, {
        withCredentials: true,
      });
      toast.success("Deleted successfully!");
      fetchMedia();
    } catch (error) {
      toast.error("Failed to delete");
    }
  };

  // ✅ FIXED: Edit function - properly sets all form data with existing values
  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      title: item.title || "",
      description: item.description || "",
      category: item.category || "general",
      videoUrl: item.videoUrl || "",
      beforeImage: null,
      afterImage: null,
    });
    setShowModal(true);
  };

  // ✅ FIXED: Update function
  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const updateData = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
      };

      // For videos, update the URL if changed
      if (activeTab === "videos" && formData.videoUrl) {
        const embedUrl = convertToEmbedUrl(formData.videoUrl);
        if (embedUrl.includes("youtube.com/embed/")) {
          updateData.videoUrl = embedUrl;
        } else {
          // If URL hasn't changed, keep the original
          updateData.videoUrl = formData.videoUrl;
        }
      }

      await axios.put(
        `http://localhost:4000/api/v1/media/media/${editingItem._id}`,
        updateData,
        { withCredentials: true },
      );

      toast.success("Updated successfully!");
      setShowModal(false);
      setEditingItem(null);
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
      toast.error(error.response?.data?.message || "Update failed");
    }
    setLoading(false);
  };

  const filteredMedia = media.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.description &&
        item.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory =
      filterCategory === "all" || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "general", label: "General" },
    { value: "acne", label: "Acne" },
    { value: "hair", label: "Hair" },
    { value: "anti-aging", label: "Anti-Aging" },
    { value: "pigmentation", label: "Pigmentation" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 sm:p-6 lg:p-8"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Media <span className="text-primary-500">Management</span>
          </h1>
          <p className="text-gray-500 mt-1">
            Manage videos and before/after transformations
          </p>
        </div>
        <button
          onClick={() => {
            setEditingItem(null);
            setFormData({
              title: "",
              description: "",
              category: "general",
              videoUrl: "",
              beforeImage: null,
              afterImage: null,
            });
            setShowModal(true);
          }}
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-secondary-600 text-white rounded-xl font-medium shadow-lg shadow-primary-500/30 hover:shadow-primary-600/40 transition-all duration-300"
        >
          <Plus className="w-5 h-5" />
          Add New
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 bg-white rounded-2xl p-1 shadow-lg border border-gray-100">
        <button
          onClick={() => setActiveTab("videos")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-all duration-300 ${
            activeTab === "videos"
              ? "bg-gradient-to-r from-primary-500 to-secondary-600 text-white shadow-lg shadow-primary-500/30"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          <Video className="w-5 h-5" />
          Videos
        </button>
        <button
          onClick={() => setActiveTab("before-after")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-all duration-300 ${
            activeTab === "before-after"
              ? "bg-gradient-to-r from-primary-500 to-secondary-600 text-white shadow-lg shadow-primary-500/30"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          <Image className="w-5 h-5" />
          Before/After
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search media..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
          />
        </div>
        <div className="relative w-full sm:w-48">
          <Filter className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="w-full pl-9 pr-8 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm appearance-none"
          >
            {categories.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-2.5 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Media Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
          <span className="ml-3 text-gray-500">Loading...</span>
        </div>
      ) : filteredMedia.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl shadow-lg border border-gray-100">
          <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-2xl flex items-center justify-center">
            {activeTab === "videos" ? (
              <Video className="w-10 h-10 text-gray-400" />
            ) : (
              <Image className="w-10 h-10 text-gray-400" />
            )}
          </div>
          <h3 className="text-xl font-semibold text-gray-700">
            No {activeTab === "videos" ? "videos" : "transformations"} found
          </h3>
          <p className="text-gray-500 mt-2">
            Click the "Add New" button to upload your first{" "}
            {activeTab === "videos" ? "video" : "transformation"}
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMedia.map((item, index) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              {item.type === "video" ? (
                <div className="aspect-video bg-black">
                  <iframe
                    src={item.videoUrl}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title={item.title}
                  />
                </div>
              ) : (
                <div className="relative aspect-video bg-gray-100">
                  <div className="relative w-full h-full overflow-hidden">
                    <img
                      src={item.afterImage?.url}
                      alt="After"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{ width: "50%" }}
                    >
                      <img
                        src={item.beforeImage?.url}
                        alt="Before"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-primary-500">
                      <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center shadow-lg">
                        <span className="text-white text-xs font-bold">VS</span>
                      </div>
                    </div>
                    <div className="absolute bottom-2 left-2 bg-black/70 text-white px-3 py-1 rounded-full text-xs flex items-center gap-1">
                      <Image className="w-3 h-3" />
                      Before/After
                    </div>
                  </div>
                </div>
              )}
              <div className="p-4">
                <h3 className="font-bold text-gray-800">{item.title}</h3>
                {item.description && (
                  <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                    {item.description}
                  </p>
                )}
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
                  <span className="text-xs bg-primary-50 text-primary-600 px-3 py-1 rounded-full capitalize">
                    {item.category}
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-all"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  {editingItem ? "Edit" : "Add New"}{" "}
                  {activeTab === "videos" ? "Video" : "Transformation"}
                </h2>
                <button
                  onClick={() => {
                    setShowModal(false);
                    setEditingItem(null);
                  }}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <form
                onSubmit={editingItem ? handleUpdate : handleSubmit}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    placeholder="Enter title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    rows="3"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    placeholder="Enter description"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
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

                {/* ✅ FIXED: Show video URL in edit mode */}
                {activeTab === "videos" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      YouTube Video URL{" "}
                      {editingItem && "(Current URL shown below)"}
                    </label>

                    {/* Show current URL in edit mode */}
                    {editingItem && (
                      <div className="mb-3 p-3 bg-blue-50 rounded-xl border border-blue-200">
                        <div className="flex items-start gap-2">
                          <Eye className="w-4 h-4 text-blue-500 mt-0.5" />
                          <div>
                            <p className="text-xs font-medium text-blue-700">
                              Current URL:
                            </p>
                            <p className="text-xs text-blue-600 break-all">
                              {editingItem.videoUrl}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    <input
                      type="url"
                      required={!editingItem}
                      placeholder="https://www.youtube.com/embed/VIDEO_ID"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      value={formData.videoUrl}
                      onChange={(e) =>
                        setFormData({ ...formData, videoUrl: e.target.value })
                      }
                    />

                    {!editingItem && (
                      <p className="text-xs text-gray-500 mt-1">
                        Example: https://www.youtube.com/embed/dQw4w9WgXcQ
                      </p>
                    )}

                    {editingItem && (
                      <p className="text-xs text-gray-500 mt-2">
                        💡 Leave empty to keep current URL, or paste a new one
                        to update
                      </p>
                    )}
                  </div>
                )}

                {/* ✅ FIXED: Show current images in edit mode */}
                {activeTab === "before-after" && editingItem && (
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                    <p className="text-sm font-medium text-gray-700 mb-3">
                      Current Images
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">
                          Before Image
                        </p>
                        {editingItem.beforeImage?.url ? (
                          <img
                            src={editingItem.beforeImage.url}
                            alt="Current Before"
                            className="w-full h-32 object-cover rounded-lg border border-gray-200"
                          />
                        ) : (
                          <div className="w-full h-32 bg-gray-200 rounded-lg flex items-center justify-center">
                            <p className="text-xs text-gray-400">No image</p>
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">
                          After Image
                        </p>
                        {editingItem.afterImage?.url ? (
                          <img
                            src={editingItem.afterImage.url}
                            alt="Current After"
                            className="w-full h-32 object-cover rounded-lg border border-gray-200"
                          />
                        ) : (
                          <div className="w-full h-32 bg-gray-200 rounded-lg flex items-center justify-center">
                            <p className="text-xs text-gray-400">No image</p>
                          </div>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-yellow-600 mt-3">
                      ⚠️ To change images, delete and re-upload. Edit only
                      allows changing title, description, and category.
                    </p>
                  </div>
                )}

                {/* Show file inputs only when adding new */}
                {!editingItem && activeTab === "before-after" && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Before Image *
                      </label>
                      <input
                        type="file"
                        required
                        accept="image/*"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            beforeImage: e.target.files[0],
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        After Image *
                      </label>
                      <input
                        type="file"
                        required
                        accept="image/*"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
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
                    className="flex-1 py-3 bg-gradient-to-r from-primary-500 to-secondary-600 text-white rounded-xl font-medium hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        {editingItem ? "Updating..." : "Uploading..."}
                      </>
                    ) : (
                      <>
                        <Upload className="w-5 h-5" />
                        {editingItem ? "Update" : "Upload"}
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false);
                      setEditingItem(null);
                    }}
                    className="flex-1 py-3 border border-gray-200 text-gray-600 rounded-xl font-medium hover:bg-gray-50 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default MediaManagement;
