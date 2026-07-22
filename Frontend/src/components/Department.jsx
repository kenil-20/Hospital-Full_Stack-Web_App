import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { Stethoscope, Heart, Brain, Bone, Dna, Activity } from "lucide-react";

const Department = () => {
  const departmentsArray = [
    { name: "Pediatrics", icon: Heart, color: "from-pink-500 to-rose-500" },
    { name: "Orthopedics", icon: Bone, color: "from-blue-500 to-cyan-500" },
    { name: "Cardiology", icon: Heart, color: "from-red-500 to-orange-500" },
    { name: "Neurology", icon: Brain, color: "from-purple-500 to-indigo-500" },
    { name: "Oncology", icon: Dna, color: "from-green-500 to-emerald-500" },
    {
      name: "Radiology",
      icon: Activity,
      color: "from-yellow-500 to-amber-500",
    },
    {
      name: "Physical Therapy",
      icon: Stethoscope,
      color: "from-teal-500 to-cyan-500",
    },
    { name: "Dermatology", icon: Heart, color: "from-rose-500 to-pink-500" },
    { name: "ENT", icon: Stethoscope, color: "from-indigo-500 to-purple-500" },
  ];

  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 1280 },
      items: 4,
    },
    desktop: {
      breakpoint: { max: 1280, min: 1024 },
      items: 3,
    },
    tablet: {
      breakpoint: { max: 1024, min: 640 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 640, min: 0 },
      items: 1,
    },
  };

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 via-white to-primary-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-3">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">
            Medical Departments
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-full mx-auto mt-2"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Explore our comprehensive range of medical specialties and expert
            care services
          </p>
        </div>

        <Carousel
          responsive={responsive}
          infinite={true}
          autoPlay={true}
          autoPlaySpeed={3000}
          keyBoardControl={true}
          customTransition="all .5s ease"
          transitionDuration={500}
          containerClass="carousel-container"
          removeArrowOnDeviceType={["tablet", "mobile"]}
          dotListClass="custom-dot-list-style"
          itemClass="px-2" // Keep original spacing
        >
          {departmentsArray.map((department, index) => (
            <div key={index} className="group py-5">
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
                <div
                  className={`h-2 bg-gradient-to-r ${department.color}`}
                ></div>
                <div className="p-6 text-center">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${department.color} flex items-center justify-center mx-auto mb-4 shadow-lg transform group-hover:scale-110 transition-transform duration-300`}
                  >
                    <department.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-1">
                    {department.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">
                    Expert care for {department.name.toLowerCase()}
                  </p>
                  {/* FIXED: Button with proper styling */}
                  <button className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center justify-center gap-1 mx-auto group-hover:gap-2 transition-all">
                    Learn More
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
};

export default Department;
