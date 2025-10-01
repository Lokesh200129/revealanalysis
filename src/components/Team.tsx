import React, { useState } from 'react';
import { Users, Linkedin, Github, Twitter } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import JobApplicationModal from './JobApplicationModal';

const Team = () => {
  const team = [
    {
      name: 'Harsh Vardhan',
      role: 'CEO & Founder',
      bio: 'B.Tech(Electrical and Electronics),Working in Data science since 2022.',
      image: ' /images/Harsh.jpg',
      social: {
        linkedin: 'https://www.linkedin.com/in/harsh-vardhan-4ab80b346/',
        twitter: 'https://x.com/Harshav58146043',
        github: 'https://github.com/HarshCoder1122'
      }
    },
    {
      name: 'Harshita Chetri',
      role: 'Chief Technology Officer',
      bio: 'B.Tech in CSE,Learning Data Science and working in neural networks and deep learning.',
      image: '/images/Harshita.jpg',
      social: {
        linkedin: 'https://www.linkedin.com/in/harshita-chetri-967794319',
        twitter: '#',
        github: 'https://github.com/harshitachetri'
      }
    },
    {
      name: 'Harsh Vardhan Tripathi',
      role: 'Chief Bussiness Officer',
      bio: 'Insight specialist, Tableu Expert, Learning and Leading Data Analytics.',
      image: 'https://images.pexels.com/photos/3778876/pexels-photo-3778876.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      social: {
        linkedin: '#',
        twitter: '#',
        github: '#'
      }
    },
    {
      name: 'Aniket Sharma',
      role: 'Head (WEB Development)',
      bio: 'I am Aniket Sharma, a passionate political strategist, educator, and content creator specializing in political science.',
      image: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      social: {
        linkedin: 'https://www.linkedin.com/in/aniket-sharrmaa-0457a6316/',
        twitter: '#',
        github: '#'
      }
    }
  ];

  const handleSocialClick = (platform: string, member: string) => {
    const memberData = team.find(m => m.name === member);
    if (memberData) {
      window.open(memberData.social[platform as keyof typeof memberData.social], '_blank');
    }
  };

  const [isJobModalOpen, setIsJobModalOpen] = useState(false);

  const handleCareerClick = (action: string) => {
    if (action === 'View Open Positions') {
      setIsJobModalOpen(true);
    } else {
      console.log(`${action} clicked`);
      // Handle other career actions here
    }
  };

  return (
    <section id="team" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white text-blue-800 text-sm font-medium mb-6 shadow-sm border border-gray-200">
            <Users className="w-4 h-4 mr-2" />
            Our Team
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Meet the Experts Behind
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {' '}RevealIQ
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our world-class team combines decades of experience in data science, 
            machine learning, and enterprise software development.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {team.map((member, index) => (
            <ScrollReveal key={index} delay={index * 120}>
              <div 
                className="group bg-white border border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
              {/* Photo */}
              <div className="relative mb-6">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto object-cover group-hover:scale-105 transition-transform duration-300 ring-4 ring-gray-100 group-hover:ring-blue-200"
                  onError={(e) => {
                    e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=3b82f6&color=fff&size=96`;
                  }}
                />
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-600/10 to-purple-600/10 group-hover:opacity-0 transition-opacity duration-300"></div>
              </div>

              {/* Info */}
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <div className="text-blue-600 font-medium mb-3">{member.role}</div>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </div>

              {/* Social Links */}
              <div className="flex justify-center space-x-3">
                <button 
                  onClick={() => handleSocialClick('linkedin', member.name)}
                  className="text-gray-400 hover:text-blue-600 transition-colors p-2 hover:bg-blue-50 rounded-lg"
                  aria-label={`${member.name}'s LinkedIn`}
                >
                  <Linkedin className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => handleSocialClick('twitter', member.name)}
                  className="text-gray-400 hover:text-blue-400 transition-colors p-2 hover:bg-blue-50 rounded-lg"
                  aria-label={`${member.name}'s Twitter`}
                >
                  <Twitter className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => handleSocialClick('github', member.name)}
                  className="text-gray-400 hover:text-gray-800 transition-colors p-2 hover:bg-gray-100 rounded-lg"
                  aria-label={`${member.name}'s GitHub`}
                >
                  <Github className="w-5 h-5" />
                </button>
              </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Company Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16 py-8 bg-white rounded-2xl shadow-lg border border-gray-200">
          <ScrollReveal delay={0}>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
            <div className="text-gray-600">Team Members</div>
          </div>
          </ScrollReveal>
          <ScrollReveal delay={120}>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">10+</div>
            <div className="text-gray-600">Years Experience</div>
          </div>
          </ScrollReveal>
          <ScrollReveal delay={240}>
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">25+</div>
            <div className="text-gray-600">PhD holders</div>
          </div>
          </ScrollReveal>
          <ScrollReveal delay={360}>
          <div className="text-center">
            <div className="text-3xl font-bold text-cyan-600 mb-2">15+</div>
            <div className="text-gray-600">Countries</div>
          </div>
          </ScrollReveal>
        </div>

        {/* Join Our Team CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 lg:p-12 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white/10 p-4 rounded-full">
              <Users className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <h3 className="text-3xl font-bold text-white mb-4">
            Join Our Growing Team
          </h3>
          
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            We're always looking for talented individuals who are passionate about data, 
            AI, and solving complex business problems. Come build the future with us.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => handleCareerClick('View Open Positions')}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors transform hover:scale-105"
            >
              View Open Positions
            </button>
            <button 
              onClick={() => handleCareerClick('Learn About Culture')}
              className="border border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-blue-600 transition-colors transform hover:scale-105"
            >
              Learn About Our Culture
            </button>
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-white rounded-xl shadow-md border border-gray-200">
            <div className="text-2xl mb-3">🚀</div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Innovation First</h4>
            <p className="text-gray-600 text-sm">We push the boundaries of what's possible with data and AI.</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-md border border-gray-200">
            <div className="text-2xl mb-3">🤝</div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Collaboration</h4>
            <p className="text-gray-600 text-sm">Great ideas come from diverse teams working together.</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-md border border-gray-200">
            <div className="text-2xl mb-3">🎯</div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Impact Driven</h4>
            <p className="text-gray-600 text-sm">Every project we work on creates meaningful business value.</p>
          </div>
        </div>
      </div>

      {/* Job Application Modal */}
      <JobApplicationModal
        isOpen={isJobModalOpen}
        onClose={() => setIsJobModalOpen(false)}
      />
    </section>
  );
};

export default Team;
