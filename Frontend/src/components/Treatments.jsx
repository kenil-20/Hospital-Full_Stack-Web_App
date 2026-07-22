import React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Flower2,
  Wand2,
  Heart,
  Droplets,
  Sun,
  Moon,
  Star,
  ArrowRight,
} from "lucide-react";

const Treatments = () => {
  const treatments = [
    {
      icon: Sparkles,
      title: "Laser Therapy",
      description: "Advanced laser treatments for skin rejuvenation",
      color: "from-rose-400 to-pink-500",
      price: "$150+",
    },
    {
      icon: Flower2,
      title: "Facial Treatments",
      description: "Customized facials using natural ingredients",
      color: "from-emerald-400 to-teal-500",
      price: "$80+",
    },
    {
      icon: Wand2,
      title: "Chemical Peels",
      description: "Professional peels for glowing, radiant skin",
      color: "from-gold-400 to-amber-500",
      price: "$120+",
    },
    {
      icon: Droplets,
      title: "HydraFacial",
      description: "Deep cleansing and hydration treatment",
      color: "from-blue-400 to-cyan-500",
      price: "$200+",
    },
    {
      icon: Sun,
      title: "Sun Damage Repair",
      description: "Reverse sun damage with advanced treatments",
      color: "from-orange-400 to-red-500",
      price: "$180+",
    },
    {
      icon: Moon,
      title: "Night Recovery",
      description: "Overnight skin repair and renewal",
      color: "from-purple-400 to-indigo-500",
      price: "$100+",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-white to-rose-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-rose-100 rounded-full text-rose-700 text-sm font-medium mb-3"
          >
            <Sparkles className="w-4 h-4" />
            Our Services
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold text-gray-800"
          >
            Premium <span className="gradient-text">Skincare Treatments</span>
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
            Discover our range of professional skincare treatments designed to
            give you radiant, healthy skin
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {treatments.map((treatment, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="beauty-card p-6 hover:shadow-2xl transition-all">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${treatment.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}
                >
                  <treatment.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {treatment.title}
                </h3>
                <p className="text-sm text-gray-500 mb-3">
                  {treatment.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-rose-500">
                    {treatment.price}
                  </span>
                  <button className="text-rose-500 hover:text-rose-600 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Treatments;
