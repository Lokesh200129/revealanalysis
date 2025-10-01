import React from 'react';
import { CheckCircle, Clock, Shield, Zap, Users, Globe } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const Features = () => {
  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast Processing',
      description: 'Process terabytes of data in minutes, not hours, with our optimized infrastructure.'
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-grade security with end-to-end encryption and compliance certifications.'
    },
    {
      icon: Globe,
      title: 'Scalable Architecture',
      description: 'Auto-scaling solutions that grow with your business needs and data volumes.'
    },
    {
      icon: Clock,
      title: 'Real-time Analytics',
      description: 'Get instant insights with streaming analytics and real-time data processing.'
    },
    {
      icon: Users,
      title: 'Collaborative Platform',
      description: 'Enable team collaboration with shared workspaces and interactive dashboards.'
    },
    {
      icon: CheckCircle,
      title: '99.9% Uptime SLA',
      description: 'Reliable infrastructure with guaranteed uptime and 24/7 monitoring.'
    }
  ];

  const stats = [
    { value: '1000+', label: 'Active Clients', color: 'text-blue-600' },
    { value: '50TB', label: 'Data Processed Daily', color: 'text-purple-600' },
    { value: '99.9%', label: 'Uptime Guarantee', color: 'text-indigo-600' },
    { value: '24/7', label: 'Expert Support', color: 'text-cyan-600' }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6">
            <Zap className="w-4 h-4 mr-2" />
            Platform Features
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Built for
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {' '}Performance
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our platform combines cutting-edge technology with intuitive design to deliver 
            unparalleled performance and user experience.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <ScrollReveal key={index} delay={index * 100}>
                <div 
                  className="group bg-white border border-gray-200 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8 lg:p-12 shadow-xl border border-gray-200">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Trusted by Industry Leaders
            </h3>
            <p className="text-lg text-gray-600">
              Join thousands of companies that rely on RevealIQ for their data needs
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <ScrollReveal key={index} delay={index * 120}>
                <div className="text-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className={`text-4xl font-bold ${stat.color} mb-2`}>{stat.value}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Experience These Features?
            </h3>
            <p className="text-gray-600 mb-6">
              Start your free trial today and see how RevealIQ can transform your data operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Start Free Trial
              </button>
              <button
                className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Book a Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
