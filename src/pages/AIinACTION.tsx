import React from 'react';
import { ArrowLeft, Play, Eye, Cpu, BarChart3, Sparkles, Users, CheckCircle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SeeAIInAction = () => {
  const navigate = useNavigate();

  const demos = [
    {
      title: "Real-time Predictions",
      description: "Upload data and watch our AI instantly generate predictive insights.",
      icon: <BarChart3 className="w-8 h-8 text-purple-600" />,
      action: "Try Prediction Demo",
    },
    {
      title: "Computer Vision Showcase",
      description: "See how our models detect objects and extract insights from images.",
      icon: <Eye className="w-8 h-8 text-pink-600" />,
      action: "View Vision Demo",
    },
    {
      title: "Customer Insights",
      description: "AI-driven segmentation and personalization strategies in action.",
      icon: <Users className="w-8 h-8 text-indigo-600" />,
      action: "Explore Insights",
    },
  ];

  const handleBackToHome = () => {
    navigate('/');
  };

  const handleDemoAction = (action: string) => {
    // Route users sensibly based on the action
    if (action === 'Try Prediction Demo' || action === 'Explore Insights') {
      // Send user to contact to request access to live demos
      navigate('/');
      setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
    if (action === 'View Vision Demo') {
      navigate('/services/ai-ml');
      return;
    }
    // Fallback: scroll to contact
    navigate('/');
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium mb-6">
            <Cpu className="w-4 h-4 mr-2" />
            See AI in Action
          </div>

          <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
            Experience <span className="text-pink-300">AI Power</span> Live
          </h1>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto mb-10 leading-relaxed">
            Don’t just read about AI—interact with it. Explore our live demos and see how RevealIQ brings 
            machine learning into real-world action.
          </p>

          <div className="relative mx-auto max-w-3xl">
            <div className="relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-12 aspect-video flex flex-col items-center justify-center shadow-lg">
              <div 
                className="bg-white/20 p-6 rounded-full mb-6 mx-auto hover:bg-white/30 transition-colors duration-300 cursor-pointer"
                onClick={() => handleDemoAction("Play Intro Video")}
              >
                <Play className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold">Watch Intro Demo</h3>
              <p className="text-purple-100">A glimpse into our AI in real-world use cases</p>
            </div>
            <div className="absolute -top-4 -right-4 bg-pink-400 p-3 rounded-xl shadow-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </section>

      {/* Demo Cards */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Interactive AI Demos</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Try our hands-on AI showcases and explore how our models work in real-time.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {demos.map((demo, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-purple-50 to-pink-50 border border-gray-200 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-center"
              >
                <div className="flex justify-center mb-6">{demo.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{demo.title}</h3>
                <p className="text-gray-600 mb-6">{demo.description}</p>
                <button
                  onClick={() => handleDemoAction(demo.action)}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300"
                >
                  {demo.action}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Explore AI with RevealIQ?</h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Discover how our AI solutions can transform your business. Get a guided demo or start your AI journey today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => {
                navigate('/');
                setTimeout(() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105"
            >
              Get a Guided Demo
              <ArrowRight className="inline-block w-5 h-5 ml-2" />
            </button>
            <button
              onClick={() => navigate('/services/ai-ml')}
              className="border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors"
            >
              Explore Case Studies
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SeeAIInAction;
