import React from 'react';
import { ArrowLeft, Brain, Zap, Target, CheckCircle, Play, TrendingUp, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';

const AIMLPage = () => {
  const navigate = useNavigate();
  
  const mlProcess = [
    {
      step: '01',
      title: 'Data Preparation',
      description: 'Clean and prepare your data for machine learning with advanced preprocessing techniques.',
      details: ['Feature engineering', 'Data normalization', 'Missing value handling', 'Outlier detection']
    },
    {
      step: '02',
      title: 'Model Development',
      description: 'Build and train custom machine learning models tailored to your specific business needs.',
      details: ['Algorithm selection', 'Hyperparameter tuning', 'Cross-validation', 'Performance optimization']
    },
    {
      step: '03',
      title: 'Model Validation',
      description: 'Rigorously test models to ensure accuracy, reliability, and real-world performance.',
      details: ['A/B testing', 'Statistical validation', 'Bias detection', 'Performance metrics']
    },
    {
      step: '04',
      title: 'Deployment & Monitoring',
      description: 'Deploy models to production with continuous monitoring and automatic retraining.',
      details: ['MLOps pipelines', 'Real-time monitoring', 'Automated retraining', 'Performance tracking']
    }
  ];

  const capabilities = [
    'Predictive Analytics & Forecasting',
    'Natural Language Processing (NLP)',
    'Computer Vision & Image Recognition',
    'Recommendation Systems',
    'Anomaly Detection & Fraud Prevention',
    'Customer Segmentation & Personalization'
  ];

  const handleBackToHome = () => {
    console.log('Navigate back to home');
    navigate('/');
  };

  const handleButtonClick = (action: string) => {
    console.log(`${action} clicked`);
    
    switch (action) {
      case 'See AI in Action':
        // Navigate to demo page or open modal
        navigate('/ai-in-action');
        // Alternative: setShowDemoModal(true);
        break;
        
      case 'Download AI Guide':
  try {
    const link = document.createElement('a');
    // Use the correct path relative to your public folder
    link.href = '/AI-ML-Guide.pdf';  // The file should be in your public folder
    link.setAttribute('download', 'AI-ML-Guide.pdf');
    link.setAttribute('type', 'application/pdf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error('Error downloading file:', error);
    // Fallback: Open in new tab
    window.open('/AI-ML-Guide.pdf', '_blank');
  }
  break;
        
      case 'Start AI Project':
      navigate('/');  // First navigate to home
      setTimeout(() => {  // Wait for navigation to complete
        const contactSection = document.getElementById('contact');
        contactSection?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      break;
        
      case 'View AI Case Studies':
        // Navigate to case studies page
        navigate('/case-studies');
        break;
        
      default:
        console.warn(`Unknown action: ${action}`);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button 
            onClick={handleBackToHome}
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium mb-6">
                <Brain className="w-4 h-4 mr-2" />
                AI/ML Analytics
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                Intelligent
                <span className="text-pink-300"> Analytics</span>
              </h1>
              
              <p className="text-xl text-purple-100 mb-8 leading-relaxed">
                Harness the power of artificial intelligence and machine learning to uncover 
                hidden patterns, predict future trends, and automate complex decision-making processes.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => handleButtonClick('See AI in Action')}
                  className="bg-white text-purple-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
                >
                  See AI in Action
                </button>
                <button
                  onClick={() => handleButtonClick('Download AI Guide')}
                  className="border border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-purple-600 transition-all duration-300 transform hover:scale-105"
                >
                  Download AI Guide
                </button>
              </div>
            </div>

            <div className="relative">
              {/* AI/ML Demo Video */}
              <div className="relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 aspect-video flex items-center justify-center">
                <div className="text-center">
                  <div 
                    className="bg-white/20 p-6 rounded-full mb-4 mx-auto w-fit hover:bg-white/30 transition-colors duration-300 cursor-pointer"
                    onClick={() => handleButtonClick('See AI in Action')}
                  >
                    <Play className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">AI/ML Models in Action</h3>
                  <p className="text-purple-100">See how our algorithms learn and predict</p>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-pink-400 p-3 rounded-xl shadow-lg">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-purple-500 p-3 rounded-xl shadow-lg">
                <Target className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ML Process */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our AI/ML Development Process</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              From data preparation to production deployment, we follow a proven methodology 
              that ensures your AI/ML models deliver real business value.
            </p>
          </div>

          <div className="space-y-16">
            {mlProcess.map((step, index) => (
              <ScrollReveal key={index} delay={index * 120}>
              <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="flex items-center mb-6">
                    <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xl font-bold w-12 h-12 rounded-full flex items-center justify-center mr-4">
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
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 aspect-square flex items-center justify-center shadow-lg border border-gray-100">
                    <div className="text-center">
                      <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 rounded-full mb-4 mx-auto w-fit">
                        <Brain className="w-12 h-12 text-white" />
                      </div>
                      <div className="text-6xl font-bold text-purple-600 mb-2">{step.step}</div>
                      <div className="text-gray-600 font-medium">{step.title}</div>
                    </div>
                  </div>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">AI/ML Capabilities</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              From predictive analytics to computer vision, we deliver cutting-edge AI solutions 
              that drive business growth and operational efficiency.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((capability, index) => (
              <ScrollReveal key={index} delay={index * 100}>
              <div 
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-3 rounded-lg w-fit mb-4">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-lg">{capability}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Advanced machine learning solutions tailored to your specific business needs and requirements.
                </p>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">AI/ML Success Metrics</h2>
            <p className="text-lg text-gray-600">Real results from our AI/ML implementations</p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-purple-50 rounded-xl">
              <div className="text-4xl font-bold text-purple-600 mb-2">95%</div>
              <div className="text-gray-600">Model Accuracy</div>
            </div>
            <div className="text-center p-6 bg-pink-50 rounded-xl">
              <div className="text-4xl font-bold text-pink-600 mb-2">40%</div>
              <div className="text-gray-600">Cost Reduction</div>
            </div>
            <div className="text-center p-6 bg-indigo-50 rounded-xl">
              <div className="text-4xl font-bold text-indigo-600 mb-2">60%</div>
              <div className="text-gray-600">Time Savings</div>
            </div>
            <div className="text-center p-6 bg-cyan-50 rounded-xl">
              <div className="text-4xl font-bold text-cyan-600 mb-2">200+</div>
              <div className="text-gray-600">Models Deployed</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Implement AI/ML?</h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Let our AI experts help you identify opportunities and build custom machine learning 
            solutions that deliver measurable business impact.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => handleButtonClick('Start AI Project')}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105"
            >
              Start AI Project
              <ArrowRight className="inline-block w-5 h-5 ml-2" />
            </button>
            <button 
              onClick={() => handleButtonClick('View AI Case Studies')}
              className="border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors"
            >
              View AI Case Studies
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AIMLPage;
