import React from 'react';
import html from '../assets/html.png';
import css from '../assets/css.png';
import js from '../assets/js.jpg';
import reactjs from '../assets/reactjs.png';
import sql from '../assets/sql.png';
import python from '../assets/python.png';
import mongodb from '../assets/mongodb.png';
import nodejs from '../assets/nodejsLight.svg';

const Skills = () => {
  return (
    <div 
      id="skills" 
      className="min-h-screen w-full py-10 flex flex-col items-center justify-center"
      style={{
        backgroundImage: 'linear-gradient(90deg, #1E3A8A, #9333EA)', 
      }}
    >
      <div className="text-center text-3xl md:text-4xl font-bold pb-10">
        <span className="text-white">Technical</span> <span className="text-purple-300">Skills</span>
      </div>

      <div className="grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-20 px-6 md:px-16">
        {[
          { src: html, name: 'HTML', color: 'bg-orange-500' },
          { src: css, name: 'CSS', color: 'bg-blue-500' },
          { src: js, name: 'JavaScript', color: 'bg-yellow-500' },
          { src: reactjs, name: 'ReactJS', color: 'bg-cyan-500' },
          { src: nodejs, name: 'Node.js', color: 'bg-green-700' },
          { src: mongodb, name: 'MongoDB', color: 'bg-green-600' },
          { src: sql, name: 'SQL', color: 'bg-green-500' },
          { src: python, name: 'Python', color: 'bg-indigo-500' }
        ].map((skill, index) => (
          <div
            key={index}
            className={`flex flex-col items-center p-6 rounded-xl shadow-md border-2 transition duration-300
                        ${skill.color} border-transparent hover:scale-105 hover:shadow-lg hover:border-white`}
          >
            <img className="w-[60px] md:w-[100px] aspect-square" src={skill.src} alt={skill.name} />
            <p className="mt-2 text-lg font-semibold text-white">{skill.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
