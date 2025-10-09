import React, { useRef } from "react";
import emailjs from "emailjs-com";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_2un49b1",    
        "template_fki6lo4",   
        form.current,
        "OHiAaSPMVvLIWRZrQ"    
      )
      .then(
        (result) => {
          console.log(result.text);
          alert("Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          console.log(error.text);
          alert("Something went wrong. Try again.");
        }
      );
  };

  return (
    <div
      id="contact"
      className="min-h-screen w-full flex flex-col gap-20 md:flex-row justify-center items-center py-10 px-10 md:px-20 lg:px-25"
      style={{
        backgroundImage: "linear-gradient(90deg, #1E3A8A, #9333EA)",
      }}
    >
      <div className="w-full md:w-[40%] text-center md:text-left mb-8 md:mb-0">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Contact <span className="text-purple-300">Me</span>
        </h2>
        <p className="mt-4 text-gray-200 leading-relaxed">
          I am committed to processing your information to contact you and
          discuss your project. Feel free to reach out!
        </p>
      </div>

      <div className="w-full md:w-[50%] lg:w-[45%] bg-white bg-opacity-20 backdrop-blur-lg p-6 md:p-8 rounded-lg shadow-lg">
        <form ref={form} onSubmit={sendEmail} className="flex flex-col">
          <label className="text-lg font-medium text-white mb-2">Name</label>
          <input
            className="p-3 border border-transparent rounded-md focus:ring-2 focus:ring-purple-300 outline-none bg-gray-100 text-gray-800"
            type="text"
            name="name"
            placeholder="Enter your name"
            required
          />

          <label className="text-lg font-medium text-white mt-4 mb-2">Email</label>
          <input
            className="p-3 border border-transparent rounded-md focus:ring-2 focus:ring-purple-300 outline-none bg-gray-100 text-gray-800"
            type="email"
            name="email"
            placeholder="Enter your email"
            required
          />

          <label className="text-lg font-medium text-white mt-4 mb-2">Message</label>
          <textarea
            className="p-3 border border-transparent rounded-md focus:ring-2 focus:ring-purple-300 outline-none h-32 resize-none bg-gray-100 text-gray-800"
            name="message"
            placeholder="Enter your message"
            required
          />

          <button className="mt-6 bg-purple-500 text-white py-3 rounded-md font-semibold hover:bg-purple-400 transition duration-300">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
