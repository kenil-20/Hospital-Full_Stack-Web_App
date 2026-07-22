import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Star,
  Users,
  Heart,
  Flower2,
  Loader2,
} from "lucide-react";
import axios from "axios";

const BeforeAfter = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      const response = await axios.get(
        "http://localhost:4000/api/v1/media/all-media?type=before-after",
      );
      setResults(response.data.media || []);
    } catch (error) {
      console.error("Error fetching before/after:", error);
    }
    setLoading(false);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % results.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + results.length) % results.length);
  };

  if (!loading && results.length === 0) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="py-20">
            <Sparkles className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700">
              No Transformations Yet
            </h3>
            <p className="text-gray-500 mt-2">
              Check back soon for amazing results
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (loading) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-rose-500 animate-spin" />
            <span className="ml-3 text-gray-500">Loading gallery...</span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-rose-100 rounded-full text-rose-700 text-sm font-medium mb-3"
          >
            <Sparkles className="w-4 h-4" />
            Before & After
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold text-gray-800"
          >
            See the <span className="gradient-text">Amazing Results</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-20 h-1 bg-gradient-to-r from-rose-500 to-pink-600 rounded-full mx-auto mt-2"
          ></motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-gray-600 mt-4 max-w-2xl mx-auto"
          >
            Real transformations from our satisfied clients
          </motion.p>
        </div>

        {/* Result Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {results.map((result, index) => {
            // Generate fallback images if not available
            const beforeImage =
              result.beforeImage?.url ||
              "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=400&fit=crop";
            const afterImage =
              result.afterImage?.url ||
              "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=400&fit=crop";

            return (
              <motion.div
                key={result._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="beauty-card group"
              >
                <div className="relative">
                  <div className="grid grid-cols-2 gap-0">
                    <div className="relative">
                      <img
                        src={beforeImage}
                        alt={`${result.title} - Before`}
                        className="w-full h-56 object-cover"
                      />
                      <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs font-semibold px-3 py-1 rounded-full">
                        Before
                      </div>
                    </div>
                    <div className="relative">
                      <img
                        src={afterImage}
                        alt={`${result.title} - After`}
                        className="w-full h-56 object-cover"
                      />
                      <div className="absolute bottom-2 right-2 bg-rose-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                        After
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="flex items-center gap-4 text-white">
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="font-bold">5.0</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span>Client</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-800 text-lg">
                    {result.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {result.description || "Amazing transformation result"}
                  </p>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                    <span className="text-xs text-gray-400">
                      <Flower2 className="w-3 h-3 inline mr-1" />
                      {result.category || "Treatment"}
                    </span>
                    <span className="text-xs font-medium text-rose-500">
                      Verified Client
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
