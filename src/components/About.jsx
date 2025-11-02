import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-slate-900">About ZettaByte</h2>
          <div className="h-1 w-24 bg-blue-500 mx-auto mb-8"></div>
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            At ZettaByte, we envision a future where technology seamlessly integrates with business strategy. 
            Based in Singapore, we are at the forefront of IT innovation, specializing in AI-driven solutions, 
            cloud transformation, and enterprise-grade technology consulting.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Our mission is to empower organizations to thrive in the digital age through intelligent automation, 
            data-driven insights, and robust IT infrastructure that scales with your ambitions.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;