import React from 'react';
import { Star, Quote } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Chief Data Officer',
      company: 'TechCorp',
      image: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      content: 'RevealIQ transformed our data infrastructure completely. We went from taking weeks to analyze customer behavior to getting real-time insights that drive our product decisions.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'VP of Analytics',
      company: 'DataFlow Inc',
      image: 'https://images.pexels.com/photos/3778876/pexels-photo-3778876.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      content: 'The AI/ML models developed by RevealIQ increased our prediction accuracy by 40%. Their team truly understands the nuances of machine learning in business contexts.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Head of Business Intelligence',
      company: 'Growth Dynamics',
      image: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      content: 'Outstanding service and expertise. The dashboards they built are not just beautiful but incredibly intuitive. Our executives finally have the insights they need to make informed decisions.',
      rating: 5
    }
  ];

  const handleContactScroll = () => {
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    } else {
      console.log('Contact section not found - implement your contact navigation here');
    }
  };

  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-medium mb-6 border border-white/20">
            <Quote className="w-4 h-4 mr-2" />
            Client Testimonials
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            What Our Clients Say
          </h2>
          
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what industry leaders say about working with RevealIQ.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={index} delay={index * 120}>
              <div 
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl"
              >
              {/* Rating */}
              <div className="flex items-center mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="w-5 h-5 text-yellow-400 fill-current" 
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-300 mb-8 leading-relaxed text-lg">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-4 object-cover ring-2 ring-white/20"
                  onError={(e) => {
                    e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(testimonial.name)}&background=6366f1&color=fff&size=48`;
                  }}
                />
                <div>
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-gray-400 text-sm">{testimonial.role}</div>
                  <div className="text-blue-400 text-sm">{testimonial.company}</div>
                </div>
              </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Social Proof Section */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 py-8 border-t border-white/20">
          <ScrollReveal delay={0}><div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">500+</div>
            <div className="text-gray-400">Happy Clients</div>
          </div></ScrollReveal>
          <ScrollReveal delay={120}><div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">98%</div>
            <div className="text-gray-400">Satisfaction Rate</div>
          </div></ScrollReveal>
          <ScrollReveal delay={240}><div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">50+</div>
            <div className="text-gray-400">Industries Served</div>
          </div></ScrollReveal>
          <ScrollReveal delay={360}><div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">5★</div>
            <div className="text-gray-400">Average Rating</div>
          </div></ScrollReveal>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm border border-white/20 rounded-2xl p-8 lg:p-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Join Our Growing Community of Success Stories
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Ready to transform your data strategy and achieve similar results? 
              Let's discuss how RevealIQ can help your business grow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={handleContactScroll}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
              >
                Start Your Success Story
              </button>
              <button 
                onClick={() => console.log('View More Testimonials clicked')}
                className="border border-white/30 text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300"
              >
                View More Reviews
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;