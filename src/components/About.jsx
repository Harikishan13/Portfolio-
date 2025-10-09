import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div 
      id='about'
      className='h-screen flex flex-col items-center justify-center px-4'
      style={{
        backgroundImage: 'linear-gradient(90deg, #1E3A8A, #9333EA)', 
      }}>

      <div className="text-center text-3xl md:text-4xl font-bold pb-10">
        <span className="text-white">About</span> <span className="text-purple-300">Me</span>
      </div>
      <motion.div 
        className='mt-8 max-w-3xl p-8 bg-white bg-opacity-20 backdrop-blur-lg shadow-lg border-2 border-purple-500 rounded-2xl text-center 
                   hover:shadow-purple-500/70 transition duration-300'
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}>
        
        <p className='text-sm md:text-lg lg:text-xl font-serif text-gray-200 leading-relaxed tracking-wide'>
          I’m a <span className="text-purple-300 font-bold">Front-End Developer</span> with a strong foundation in 
          <span className="text-purple-300 font-bold"> HTML, CSS, JavaScript, Bootstrap, SQL, and React JS.</span> 
          I’m passionate about using these skills to develop innovative web applications that are user-friendly.
          <br /><br />
          I’m always eager to learn more about web development and marketing. I enjoy the challenge of coding and
          solving real-world problems. Currently, I’m looking for opportunities to join a team that values innovation
          and shares my enthusiasm for technology.
        </p>
      </motion.div>
    </div>
  );
};

export default About;
