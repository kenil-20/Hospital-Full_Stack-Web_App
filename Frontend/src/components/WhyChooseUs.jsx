import React from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Sparkles,
  Users,
  Star,
  Clock,
  Heart,
  Award,
  Flower2,
} from "lucide-react";

const WhyChooseUs = () => {
  const features = [
    {
      icon: Shield,
      title: "Certified Experts",
      description:
        "Our team consists of certified skincare professionals with years of experience",
      color: "from-rose-400 to-pink-500",
    },
    {
      icon: Sparkles,
      title: "Advanced Technology",
      description:
        "We use the latest FDA-approved technology for optimal results",
      color: "from-gold-400 to-amber-500",
    },
    {
      icon: Users,
      title: "Personalized Care",
      description: "Every treatment is customized to your unique skin needs",
      color: "from-emerald-400 to-teal-500",
    },
    {
      icon: Star,
      title: "Proven Results",
      description:
        "Thousands of satisfied clients with visible, lasting results",
      color: "from-purple-400 to-indigo-500",
    },
    {
      icon: Clock,
      title: "Flexible Scheduling",
      description: "Book appointments that fit your busy lifestyle",
      color: "from-blue-400 to-cyan-500",
    },
    {
      icon: Heart,
      title: "Loving Care",
      description: "We treat every client with compassion and respect",
      color: "from-rose-500 to-red-400",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-rose-100 rounded-full text-rose-700 text-sm font-medium mb-3"
          >
            <Sparkles className="w-4 h-4" />
            Why Choose Us
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold text-gray-800"
          >
            Why <span className="gradient-text">GlowVerse</span> is Your
          </motion.h2>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-3xl sm:text-4xl font-bold text-gray-800 mb-3"
          >
            Ultimate Skincare Destination
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-20 h-1 bg-gradient-to-r from-rose-500 to-pink-600 rounded-full mx-auto mt-2"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-rose-100/50 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] h-full">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 p-6 bg-gradient-to-r from-rose-50 to-pink-50 rounded-3xl border border-rose-200"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md flex-shrink-0">
                <Award className="w-6 h-6 text-rose-500" />
              </div>
              <div>
                <p className="font-bold text-gray-800 text-center md:text-left">
                  10+ Years
                </p>
                <p className="text-sm text-gray-500 text-center md:text-left">
                  Of Excellence
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 justify-center md:justify-start">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md flex-shrink-0">
                <Users className="w-6 h-6 text-rose-500" />
              </div>
              <div>
                <p className="font-bold text-gray-800 text-center md:text-left">
                  10,000+
                </p>
                <p className="text-sm text-gray-500 text-center md:text-left">
                  Happy Clients
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 justify-center md:justify-start">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md flex-shrink-0">
                <Star className="w-6 h-6 text-rose-500" />
              </div>
              <div>
                <p className="font-bold text-gray-800 text-center md:text-left">
                  4.9/5
                </p>
                <p className="text-sm text-gray-500 text-center md:text-left">
                  Average Rating
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 justify-center md:justify-start">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md flex-shrink-0">
                <Flower2 className="w-6 h-6 text-rose-500" />
              </div>
              <div>
                <p className="font-bold text-gray-800 text-center md:text-left">
                  100%
                </p>
                <p className="text-sm text-gray-500 text-center md:text-left">
                  Natural Products
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
