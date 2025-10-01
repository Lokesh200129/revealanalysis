import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Users, Award, Zap, ArrowLeft, CheckCircle, Globe, Shield, Clock, Database, Brain, BarChart3 } from 'lucide-react';

const AboutPage: React.FC = () => {
  const tools = [
    { name: 'Apache Spark', category: 'Data Processing', logo: '🔥' },
    { name: 'TensorFlow', category: 'Machine Learning', logo: '🧠' },
    { name: 'Kubernetes', category: 'Infrastructure', logo: '☸️' },
    { name: 'Apache Kafka', category: 'Streaming', logo: '📡' },
    { name: 'Tableau', category: 'Visualization', logo: '📊' },
    { name: 'AWS', category: 'Cloud Platform', logo: '☁️' },
    { name: 'Docker', category: 'Containerization', logo: '🐳' },
    { name: 'PostgreSQL', category: 'Database', logo: '🐘' }
  ];

  const values = [
    {
      icon: Target,
      title: 'Innovation First',
      description: 'We stay at the forefront of data technology, constantly exploring new ways to solve complex problems.'
    },
    {
      icon: Users,
      title: 'Client Success',
      description: 'Your success is our success. We partner with you to achieve measurable business outcomes.'
    },
    {
      icon: Shield,
      title: 'Data Security',
      description: 'We prioritize data security and privacy in every solution we build and deploy.'
    },
    {
      icon: Globe,
      title: 'Global Impact',
      description: 'Our solutions help businesses worldwide make better decisions through data.'
    }
  ];

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            About
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {' '}RevealIQ
            </span>
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            We're on a mission to democratize data analytics and make advanced AI/ML accessible to businesses of all sizes.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Founded in 2020 by a team of former Google and Amazon data scientists, RevealIQ was born 
                from the frustration of seeing businesses struggle with their data despite having access 
                to powerful tools and technologies.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We realized that the gap wasn't in the technology itself, but in the expertise needed to 
                implement, optimize, and maintain these complex systems. That's why we created RevealIQ - 
                to bridge that gap and make enterprise-grade data analytics accessible to everyone.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="text-center p-6 bg-blue-50 rounded-xl">
                  <div className="text-3xl font-bold text-blue-600 mb-2">2020</div>
                  <div className="text-gray-600">Founded</div>
                </div>
                <div className="text-center p-6 bg-purple-50 rounded-xl">
                  <div className="text-3xl font-bold text-purple-600 mb-2">200+</div>
                  <div className="text-gray-600">Projects Delivered</div>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our team working"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              These core principles guide everything we do and shape how we work with our clients.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-xl w-fit mx-auto mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tools & Technologies */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Tools & Technologies</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We use industry-leading tools and technologies to deliver robust, scalable solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tools.map((tool, index) => (
              <div 
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="text-4xl mb-4">{tool.logo}</div>
                <h3 className="font-bold text-gray-900 mb-2">{tool.name}</h3>
                <p className="text-sm text-gray-600">{tool.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Meet Our Expert Team</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
            Our world-class team combines decades of experience in data science, machine learning,
            and enterprise software development.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[
              {
                name: 'Harsh Vardhan',
                role: 'CEO & Founder',
                image: '/images/Harsh.jpg'
              },
              {
                name: 'Harshita Chetri',
                role: 'Chief Technology Officer',
                image: '/images/Harshita.jpg'
              },
              {
                name: 'Harsh Vardhan Tripathi',
                role: 'Chief Business Officer',
                image: 'https://images.pexels.com/photos/3778876/pexels-photo-3778876.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop'
              },
              {
                name: 'Aniket Sharma',
                role: 'Head (WEB Development)',
                image: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop'
              }
            ].map((member, index) => (
              <div key={index} className="text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  onError={(e) => {
                    e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=3b82f6&color=fff&size=96`;
                  }}
                />
                <h3 className="font-bold text-gray-900">{member.name}</h3>
                <p className="text-blue-600">{member.role}</p>
              </div>
            ))}
          </div>

          <button
            onClick={() => {
              window.location.href = '/#team';
            }}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
          >
            View Full Team
          </button>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Services</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
            Comprehensive data solutions designed to transform your business operations and drive growth.
          </p>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              { title: 'Data Engineering', icon: Database, slug: 'data-engineering', gradient: 'from-blue-500 to-cyan-500' },
              { title: 'AI/ML Analytics', icon: Brain, slug: 'ai-ml', gradient: 'from-purple-500 to-pink-500' },
              { title: 'Business Intelligence', icon: BarChart3, slug: 'business-intelligence', gradient: 'from-indigo-500 to-purple-500' }
            ].map((service, index) => {
              const Icon = service.icon;
              return (
                <Link 
                  key={index}
                  to={`/services/${service.slug}`}
                  className="group block bg-white border border-gray-200 rounded-2xl p-8 hover:border-transparent hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className={`bg-gradient-to-r ${service.gradient} p-4 rounded-xl w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-blue-600 font-medium">Learn More →</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
