import React from "react";
import { Heart, Shield, Users, Award } from "lucide-react";

const Biography = () => {
  const stats = [
    { icon: Users, value: "10,000+", label: "Patients Treated" },
    { icon: Shield, value: "50+", label: "Expert Doctors" },
    { icon: Heart, value: "99%", label: "Satisfaction Rate" },
    { icon: Award, value: "15+", label: "Awards Won" },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/about.png"
                alt="About Us"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src =
                    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=600&fit=crop";
                }}
              />
            </div>
            {/* Floating Stats */}
            <div className="absolute -top-12 -left-20 bg-white rounded-2xl shadow-xl p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                  <Heart className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">15+</p>
                  <p className="text-sm text-gray-500">Years of Excellence</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div>
              <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-3">
                About Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">
                Who We Are
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-full mt-2"></div>
            </div>

            <p className="text-gray-600 leading-relaxed">
              MedConnect is a leading healthcare provider dedicated to
              delivering compassionate, patient-centered care. With a team of
              highly skilled medical professionals and state-of-the-art
              facilities, we strive to make quality healthcare accessible to
              everyone.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Our commitment to excellence and innovation has made us a trusted
              name in healthcare, serving thousands of patients with
              personalized treatment plans and cutting-edge medical technology.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-xl p-4 text-center"
                >
                  <stat.icon className="w-6 h-6 text-primary-600 mx-auto mb-2" />
                  <p className="text-xl font-bold text-gray-800">
                    {stat.value}
                  </p>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 pt-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-secondary-400 border-2 border-white"
                  ></div>
                ))}
              </div>
              <p className="text-sm text-gray-500">
                <span className="font-semibold text-gray-700">100+</span>{" "}
                healthcare professionals
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Biography;
