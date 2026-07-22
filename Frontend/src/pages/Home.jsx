import React from "react";
import Hero from "../components/Hero";
import BeforeAfter from "../components/BeforeAfter";
import VideoTestimonials from "../components/VideoTestimonials";
import Treatments from "../components/Treatments";
import WhyChooseUs from "../components/WhyChooseUs";
import AppointmentForm from "../components/AppointmentForm";
import MessageForm from "../components/MessageForm";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <WhyChooseUs />
      <Treatments />
      <BeforeAfter />
      <VideoTestimonials />
      <MessageForm />
    </div>
  );
};

export default Home;
