import React from 'react';
import { Cloud, Brain, Shield, Code, TrendingUp } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Cloud className="w-8 h-8" />,
      title: "Cloud Migration & Infrastructure",
      description: "Seamlessly transition your business to the cloud with our expert migration strategies and scalable infrastructure solutions."
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI & Data Analytics Solutions",
      description: "Harness the power of artificial intelligence and advanced analytics to transform your data into actionable insights."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Cybersecurity & Compliance",
      description: "Protect your digital assets with comprehensive security frameworks and ensure compliance with global standards."
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Enterprise Software Development",
      description: "Build robust, scalable applications tailored to your business needs with cutting-edge technologies."
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "IT Consulting & Digital Strategy",
      description: "Navigate digital transformation with strategic guidance from our experienced IT consultants."
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 text-slate-900">Our Services</h2>
          <div className="h-1 w-24 bg-blue-500 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive IT solutions designed to accelerate your digital transformation journey
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="text-blue-500 mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;