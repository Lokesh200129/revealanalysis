import React from 'react';
import { ArrowLeft, Database, Zap, Shield, CheckCircle, Play, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DataEngineeringPage = () => {
  const processSteps = [
    {
      step: '01',
      title: 'Data Ingestion',
      description: 'Collect data from multiple sources including databases, APIs, files, and streaming platforms.',
      details: ['Real-time streaming', 'Batch processing', 'API integrations', 'File uploads']
    },
    {
      step: '02',
      title: 'Data Transformation',
      description: 'Clean, validate, and transform raw data into structured, analysis-ready formats.',
      details: ['Data cleaning', 'Schema validation', 'Format conversion', 'Quality checks']
    },
    {
      step: '03',
      title: 'Data Storage',
      description: 'Store processed data in optimized data lakes and warehouses for fast retrieval.',
      details: ['Data lakes', 'Data warehouses', 'Partitioning', 'Indexing strategies']
    },
    {
      step: '04',
      title: 'Data Access',
      description: 'Provide secure, fast access to data through APIs, dashboards, and analytics tools.',
      details: ['REST APIs', 'GraphQL', 'Direct database access', 'Cached queries']
    }
  ];

  const benefits = [
    'Reduce data processing time by up to 90%',
    'Ensure 99.9% data accuracy and consistency',
    'Scale automatically with your business growth',
    'Maintain compliance with data regulations',
    'Enable real-time decision making',
    'Reduce infrastructure costs by 40%'
  ];

  const navigate = useNavigate();

  const scrollToContact = () => {
    navigate('/');
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleDownloadWhitepaper = () => {
    try {
      const link = document.createElement('a');
      link.href = '/AI-ML-Guide.pdf';
      link.setAttribute('download', 'Data-Engineering-Whitepaper.pdf');
      link.setAttribute('type', 'application/pdf');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (e) {
      window.location.href = 'mailto:revealiqanalysis@gmail.com?subject=Whitepaper%20Request&body=Please%20send%20the%20Data%20Engineering%20whitepaper.';
    }
  };

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button onClick={() => navigate('/')} className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium mb-6">
                <Database className="w-4 h-4 mr-2" />
                Data Engineering
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Build Robust Data
                <span className="text-cyan-300"> Pipelines</span>
              </h1>
              
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Transform your raw data into valuable business assets with our scalable, 
                secure, and efficient data engineering solutions.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={scrollToContact} className="bg-white text-blue-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-all duration-300 hover:scale-105">
                  Schedule Demo
                </button>
                <button onClick={scrollToContact} className="border border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-blue-600 transition-all duration-300 hover:scale-105">
                  View Case Studies
                </button>
              </div>
            </div>

            <div className="relative">
              {/* Video Placeholder */}
              <div className="relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 aspect-video flex items-center justify-center">
                <div className="text-center">
                  <div className="bg-white/20 p-6 rounded-full mb-4 mx-auto w-fit">
                    <Play className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Data Engineering in Action</h3>
                  <p className="text-blue-100">Watch how our pipelines transform raw data</p>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-cyan-400 p-3 rounded-xl shadow-lg">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-blue-500 p-3 rounded-xl shadow-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">How Data Engineering Works</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our systematic approach ensures your data flows seamlessly from source to insight.
            </p>
          </div>

          <div className="space-y-12">
            {processSteps.map((step, index) => (
              <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="flex items-center mb-6">
                    <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-xl font-bold w-12 h-12 rounded-full flex items-center justify-center mr-4">
                      {step.step}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{step.title}</h3>
                  </div>
                  
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    {step.description}
                  </p>

                  <ul className="space-y-3">
                    {step.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-center text-gray-700">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 aspect-square flex items-center justify-center">
                    <div className="text-center">
                      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-6 rounded-full mb-4 mx-auto w-fit">
                        <Database className="w-12 h-12 text-white" />
                      </div>
                      <div className="text-6xl font-bold text-blue-600 mb-2">{step.step}</div>
                      <div className="text-gray-600">{step.title}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Why Choose Our Data Engineering?
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our data engineering solutions are designed to handle the most complex data challenges 
                while providing the flexibility and scalability your business needs.
              </p>

              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-4 flex-shrink-0" />
                    <span className="text-gray-700 text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Ready to Get Started?</h3>
              <p className="text-gray-600 mb-8">
                Let's discuss your data engineering needs and design a solution that fits your requirements.
              </p>
              
              <div className="space-y-4">
                <button onClick={scrollToContact} className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-cyan-700 transition-colors">
                  Schedule Free Consultation
                </button>
                <button onClick={handleDownloadWhitepaper} className="w-full border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                  Download Technical Whitepaper
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Build Your Data Pipeline?</h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Let our data engineering experts help you build scalable, reliable data infrastructure 
            that powers your business decisions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={scrollToContact} className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all duration-200 hover:scale-105">
              Start Data Engineering Project
              <ArrowRight className="inline-block w-5 h-5 ml-2" />
            </button>
            <button onClick={scrollToContact} className="border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors">
              View Data Engineering Case Studies
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DataEngineeringPage;