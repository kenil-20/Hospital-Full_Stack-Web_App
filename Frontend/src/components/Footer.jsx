import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { Sparkles, Heart, MapPin, Phone, Mail, Flower2 } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { icon: FaInstagram, href: "#", color: "hover:text-pink-600" },
    { icon: FaFacebook, href: "#", color: "hover:text-blue-600" },
    { icon: FaTwitter, href: "#", color: "hover:text-sky-500" },
    { icon: FaYoutube, href: "#", color: "hover:text-red-600" },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-rose-400 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg shadow-rose-500/30">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">GlowVerse</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Transform your skin, transform your life. Experience premium
              skincare treatments with our expert aestheticians.
            </p>
            <div className="flex items-center gap-2">
              <Flower2 className="w-4 h-4 text-rose-400" />
              <span className="text-xs text-gray-400">
                100% Natural Products
              </span>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-4 text-white">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { path: "/", label: "Home", icon: Heart },
                {
                  path: "/appointment",
                  label: "Book Consultation",
                  icon: Sparkles,
                },
                { path: "/about", label: "About Us", icon: Flower2 },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2 text-gray-400 hover:text-rose-400 transition-colors duration-200 group"
                  >
                    <link.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4 text-white">
              Opening Hours
            </h4>
            <ul className="space-y-2">
              {[
                { day: "Monday - Friday", time: "9:00 AM - 9:00 PM" },
                { day: "Saturday", time: "10:00 AM - 8:00 PM" },
                { day: "Sunday", time: "10:00 AM - 6:00 PM" },
              ].map((item, index) => (
                <li key={index} className="flex justify-between text-sm">
                  <span className="text-gray-400">{item.day}</span>
                  <span className="text-rose-300 font-medium">{item.time}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-lg font-semibold mb-4 text-white">
              Contact Us
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-gray-400 hover:text-rose-400 transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-gray-700 flex items-center justify-center group-hover:bg-rose-500/20 transition-colors">
                  <Phone className="w-4 h-4 text-rose-400" />
                </div>
                <span className="text-sm">+91 9876543210</span>
              </div>
              <div className="flex items-start gap-3 text-gray-400 hover:text-rose-400 transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-gray-700 flex items-center justify-center group-hover:bg-rose-500/20 transition-colors">
                  <Mail className="w-4 h-4 text-rose-400" />
                </div>
                <span className="text-sm">glow@glowverse.com</span>
              </div>
              <div className="flex items-start gap-3 text-gray-400 hover:text-rose-400 transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-gray-700 flex items-center justify-center group-hover:bg-rose-500/20 transition-colors">
                  <MapPin className="w-4 h-4 text-rose-400" />
                </div>
                <span className="text-sm">Surat, Gujarat, India</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="my-8 border-t border-gray-700"
        />

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} GlowVerse Skincare. All rights
            reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`w-9 h-9 rounded-lg bg-gray-700 flex items-center justify-center text-gray-400 hover:bg-gray-600 transition-all duration-200 ${social.color}`}
              >
                <social.icon className="w-4 h-4" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
