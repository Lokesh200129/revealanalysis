import React from 'react';
import { Database, Brain, BarChart3, Cpu, TrendingUp, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      icon: Database,
      title: 'Data Engineering',
      slug: 'data-engineering',
      description: 'Build robust, scalable data pipelines that transform raw data into analysis-ready formats.',
      features: ['ETL/ELT Pipelines', 'Data Lake Architecture', 'Real-time Processing', 'Data Quality Assurance'],
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Brain,
      title: 'AI/ML Analytics',
      slug: 'ai-ml',
      description: 'Leverage cutting-edge machine learning to uncover patterns and predict future trends.',
      features: ['Predictive Analytics', 'Natural Language Processing', 'Computer Vision', 'Deep Learning Models'],
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: BarChart3,
      title: 'Business Intelligence',
      slug: 'business-intelligence',
      description: 'Create intuitive dashboards and reports that drive data-driven decision making.',
      features: ['Interactive Dashboards', 'Real-time Reporting', 'KPI Monitoring', 'Self-service Analytics'],
      gradient: 'from-indigo-500 to-purple-500'
    }
  ];
  
  const navigate = useNavigate();

  const handleServiceClick = (slug: string) => {
  window.scrollTo(0, 0);
  navigate(`/services/${slug}`);
};

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6">
            <Cpu className="w-4 h-4 mr-2" />
            Our Services
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Comprehensive Data
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {' '}Solutions
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From data engineering to advanced analytics, we provide end-to-end solutions 
            that transform your data infrastructure and unlock business value.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8 mb-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index}
                className="group bg-white border border-gray-200 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`bg-gradient-to-r ${service.gradient} p-4 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-700">
                      <TrendingUp className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button 
                  className={`inline-flex items-center w-full justify-center bg-gradient-to-r ${service.gradient} text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
                  onClick={() => handleServiceClick(service.slug)}
                >
                  Learn More
                  <span className="ml-2">→</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 lg:p-12 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white/10 p-4 rounded-full">
              <Shield className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Data Strategy?
          </h3>
          
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Let our experts design a custom solution that fits your unique business needs and scales with your growth.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              className="bg-white text-gray-900 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Schedule Consultation
            </button>
            <button
              className="border border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-gray-900 transition-colors"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Case Studies
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
