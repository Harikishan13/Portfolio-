import React from 'react'
import { BsDownload } from 'react-icons/bs';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import Profile from '../assets/Profile.jpeg';
import CV from '../assets/CV.pdf';

const Hero = () => {
  return (
    <div id="home" 
      className='w-full h-screen flex flex-col-reverse md:flex-row justify-center items-center py-5 px-5 mt-16 lg:px-40'
      style={{
        backgroundImage: 'linear-gradient(90deg, #1E3A8A, #9333EA)', 
      }}>
      
    
      <div className='w-full md:w-1/2 text-center md:text-left'>
        <h3 className='text-lg md:text-2xl lg:text-4xl text-gray-200'>Hello, I'm</h3>
        <h3 className='text-3xl md:text-5xl lg:text-6xl font-bold text-white'>Harikishan</h3>
        <h3 className='text-lg md:text-3xl lg:text-4xl text-gray-300'>Frontend Developer</h3>
        <p className='text-sm md:text-lg lg:text-xl text-gray-300 mt-3'>
          An ambitious Electronics and Communication Engineering undergraduate with a passion for web development, problem-solving, and continuous learning.
        </p>

        
        <div className='flex pt-6 gap-4 justify-center md:justify-start'>
          <a className='text-purple-400 hover:text-white transition duration-300' 
            href='https://www.linkedin.com/feed/' target='_blank'>
            <div className="p-3 rounded-full border-2 border-purple-500 hover:bg-purple-500 hover:text-white shadow-md">
              <FaLinkedin size={24} />
            </div>
          </a>
          <a className='text-purple-400 hover:text-white transition duration-300'
            href="https://github.com/" target="_blank">
            <div className="p-3 rounded-full border-2 border-purple-500 hover:bg-purple-500 hover:text-white shadow-md">
              <FaGithub size={24} />
            </div>
          </a>
          <a className='text-purple-400 hover:text-white transition duration-300'
            href="mailto:yeluguriharikishan@gmail.com" target='_blank'>
            <div className="p-3 rounded-full border-2 border-purple-500 hover:bg-purple-500 hover:text-white shadow-md">
              <FaEnvelope size={24} />
            </div>
          </a>
        </div>

        <div className='flex items-center justify-center md:justify-start gap-6 mt-6'>
          <button className='bg-purple-600 text-white px-8 py-2 rounded-lg font-semibold hover:bg-purple-500 transition duration-300 shadow-lg'>
            Hire Me
          </button>
          <a className='flex items-center text-purple-400 font-semibold hover:text-white transition duration-300' 
            href={CV} download="CV.pdf">
            Download CV <BsDownload className='ml-2 text-lg' />
          </a>
        </div>
      </div>

      <div className='w-full md:w-1/2 flex justify-center md:justify-end'>
        <img src={Profile} className='rounded-full h-[350px] w-[350px] border-4 border-purple-500 shadow-2xl' />
      </div>
    </div>
  );
}

export default Hero;
