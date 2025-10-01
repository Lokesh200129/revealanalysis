import React from 'react';
import { ArrowLeft, BarChart3, Users, CheckCircle, Play, ArrowRight, PieChart, LineChart, Target, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BusinessIntelligencePage = () => {
  const biProcess = [
    {
      step: '01',
      title: 'Requirements Analysis',
      description: 'Understand your business objectives and identify key metrics that drive decision-making.',
      details: ['Stakeholder interviews', 'KPI identification', 'Business process mapping', 'Success metrics definition']
    },
    {
      step: '02',
      title: 'Data Integration',
      description: 'Connect and consolidate data from multiple sources into a unified analytics platform.',
      details: ['Multi-source integration', 'Data modeling', 'ETL processes', 'Real-time connections']
    },
    {
      step: '03',
      title: 'Dashboard Design',
      description: 'Create intuitive, interactive dashboards that provide actionable insights at a glance.',
      details: ['User experience design', 'Interactive visualizations', 'Mobile optimization', 'Custom branding']
    },
    {
      step: '04',
      title: 'Training & Support',
      description: 'Empower your team with training and ongoing support to maximize the value of your BI solution.',
      details: ['User training sessions', 'Documentation', '24/7 support', 'Regular updates']
    }
  ];

  const features = [
    'Real-time Interactive Dashboards',
    'Self-Service Analytics Platform',
    'Automated Report Generation',
    'Mobile-First Design',
    'Advanced Data Visualization',
    'Role-Based Access Control'
  ];

  const navigate = useNavigate();

  const scrollToContact = () => {
    navigate('/');
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleDownloadBIGuide = () => {
    // If you have a BI guide, replace with the correct path; fallback to email request
    try {
      const link = document.createElement('a');
      link.href = '/AI-ML-Guide.pdf';
      link.setAttribute('download', 'BI-Guide.pdf');
      link.setAttribute('type', 'application/pdf');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (e) {
      window.location.href = 'mailto:revealiqanalysis@gmail.com?subject=BI%20Guide%20Request&body=Please%20send%20the%20BI%20guide.';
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
      <section className="py-20 bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium mb-6">
                <BarChart3 className="w-4 h-4 mr-2" />
                Business Intelligence
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Transform Data Into
                <span className="text-purple-300"> Decisions</span>
              </h1>
              
              <p className="text-xl text-indigo-100 mb-8 leading-relaxed">
                Create powerful, intuitive dashboards and reports that empower your team 
                to make data-driven decisions with confidence and speed.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={scrollToContact} className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-all duration-300 hover:scale-105">
                  View Live Demo
                </button>
                <button onClick={scrollToContact} className="border border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-indigo-600 transition-all duration-300 hover:scale-105">
                  Request Trial
                </button>
              </div>
            </div>

            <div className="relative">
              {/* BI Demo Video */}
              <div className="relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 aspect-video flex items-center justify-center">
                <div className="text-center">
                  <div className="bg-white/20 p-6 rounded-full mb-4 mx-auto w-fit">
                    <Play className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Interactive BI Dashboards</h3>
                  <p className="text-indigo-100">See how data comes to life in real-time</p>
                </div>
              </div>
              
              {/* Floating Chart Elements */}
              <div className="absolute -top-4 -right-4 bg-purple-400 p-3 rounded-xl shadow-lg">
                <PieChart className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-indigo-500 p-3 rounded-xl shadow-lg">
                <LineChart className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BI Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">How Business Intelligence Works</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our comprehensive approach ensures your BI solution delivers actionable insights 
              that drive real business outcomes.
            </p>
          </div>

          <div className="space-y-12">
            {biProcess.map((step, index) => (
              <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="flex items-center mb-6">
                    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xl font-bold w-12 h-12 rounded-full flex items-center justify-center mr-4">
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
                  <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 aspect-square flex items-center justify-center">
                    <div className="text-center">
                      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 rounded-full mb-4 mx-auto w-fit">
                        <BarChart3 className="w-12 h-12 text-white" />
                      </div>
                      <div className="text-6xl font-bold text-indigo-600 mb-2">{step.step}</div>
                      <div className="text-gray-600">{step.title}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Interactive Dashboard Preview</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Experience the power of our business intelligence dashboards with real-time data visualization.
            </p>
          </div>

          {/* Mock Dashboard */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
            <div className="grid lg:grid-cols-3 gap-8 mb-8">
              {/* KPI Cards */}
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Total Revenue</h3>
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div className="text-3xl font-bold mb-2">$2.4M</div>
                <div className="text-blue-100 text-sm">↗ 12% from last month</div>
              </div>

              <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Active Users</h3>
                  <Users className="w-5 h-5" />
                </div>
                <div className="text-3xl font-bold mb-2">45.2K</div>
                <div className="text-purple-100 text-sm">↗ 8% from last month</div>
              </div>

              <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Conversion Rate</h3>
                  <Target className="w-5 h-5" />
                </div>
                <div className="text-3xl font-bold mb-2">3.8%</div>
                <div className="text-indigo-100 text-sm">↗ 15% from last month</div>
              </div>
            </div>

            {/* Chart Placeholders */}
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-gray-50 rounded-xl p-6 h-64 flex items-center justify-center">
                <div className="text-center">
                  <LineChart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-600">Revenue Trends</h3>
                  <p className="text-gray-500 text-sm">Interactive line chart</p>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-6 h-64 flex items-center justify-center">
                <div className="text-center">
                  <PieChart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-600">User Segments</h3>
                  <p className="text-gray-500 text-sm">Dynamic pie chart</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Powerful BI Features
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our business intelligence platform combines ease of use with enterprise-grade 
                capabilities to deliver insights that matter.
              </p>

              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-4 flex-shrink-0" />
                    <span className="text-gray-700 text-lg">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Start Your BI Journey</h3>
              <p className="text-indigo-100 mb-8">
                Transform your data into actionable insights with our comprehensive business intelligence platform.
              </p>
              
              <div className="space-y-4">
                <button onClick={scrollToContact} className="w-full bg-white text-indigo-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                  Request Demo
                </button>
                <button onClick={handleDownloadBIGuide} className="w-full border border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-indigo-600 transition-colors">
                  Download BI Guide
                </button>
              </div>

              <div className="mt-8 pt-8 border-t border-white/20">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold">50+</div>
                    <div className="text-indigo-200 text-sm">Data Sources</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">99.9%</div>
                    <div className="text-indigo-200 text-sm">Uptime SLA</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Business Intelligence?</h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Create powerful dashboards and reports that empower your team to make data-driven 
            decisions with confidence and speed.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={scrollToContact} className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 hover:scale-105">
              Start BI Project
              <ArrowRight className="inline-block w-5 h-5 ml-2" />
            </button>
            <button onClick={scrollToContact} className="border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors">
              View BI Case Studies
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BusinessIntelligencePage;