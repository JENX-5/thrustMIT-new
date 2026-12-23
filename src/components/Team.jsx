import React, { useState, useEffect, useRef } from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Github, Mail } from 'lucide-react';
import { teamMembers } from '../data/teamMembers';

const Team = ({ Header, Footer, headerProps, onNavigateToJoinTeam, onNavigateHome, onScrollToSection, onNavigateToRocketWiki, onNavigateToBlog }) => {
  // Font loading
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Rajdhani:wght@400;500;600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  const roleOrder = {
    'Team Leader': 0,
    'Team Manager': 1,
    'Head of Aerodynamics': 2,
    'Head of Recovery': 3,
    'Head of Avionics': 2,
    'Head of Payload': 2,
    'Head of Propulsion and Research': 2,
    'Head of Structures': 2,
    'Head of Management': 2,
    'Senior Member': 10,
    'Faculty Advisor': 20
  };
  const currentTeamMembers = teamMembers
    .filter(member => member.id >= 23)
    .sort((a, b) => (roleOrder[a.role] ?? 10) - (roleOrder[b.role] ?? 10));

  const LazyImage = React.memo(({ src, alt }) => {
    const [isInView, setIsInView] = useState(false);
    const [imageError, setImageError] = useState(false);
    const imgRef = useRef(null);

    useEffect(() => {
      if (!src) return;
      
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        },
        { rootMargin: '200px' }
      );

      if (imgRef.current) {
        observer.observe(imgRef.current);
      }

      return () => observer.disconnect();
    }, [src]);

    const hasImage = src && !imageError;

    return (
      <div ref={imgRef} className="w-full h-full absolute inset-0">
        {!hasImage ? (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
            <div className="text-center">
              <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-blue-600/30 to-blue-800/30 flex items-center justify-center border-2 border-blue-600/50">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-20 h-20 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            </div>
          </div>
        ) : (
          <>
            {!isInView && (
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900" />
            )}
            {isInView && (
              <img
                src={src}
                alt={alt}
                onError={() => setImageError(true)}
                className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
            )}
          </>
        )}
      </div>
    );
  });

  const SocialIcon = React.memo(({ type, url }) => {
    const icons = {
      linkedin: Linkedin,
      github: Github,
      instagram: Instagram,
      email: Mail
    };
    
    const Icon = icons[type];
    const isEmail = type === 'email';
    const href = isEmail ? `mailto:${url}` : url;
    
    return (
      <a
        href={href}
        target={isEmail ? undefined : "_blank"}
        rel={isEmail ? undefined : "noopener noreferrer"}
        className="w-10 h-10 rounded-full bg-blue-600/20 border border-blue-600/30 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition-all duration-300 hover:scale-110 group/icon"
        onClick={(e) => e.stopPropagation()}
      >
        <Icon size={18} className="text-blue-400 group-hover/icon:text-white transition-colors" />
      </a>
    );
  });

  const MemberCard = React.memo(({ member }) => (
    <div className="group relative bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-xl border border-gray-800/50 rounded-2xl overflow-hidden hover:border-blue-600/50 transition-all duration-500 cursor-pointer">
      {/* Image Container */}
      <div className="relative h-96 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-blue-800/20">
          <LazyImage src={member.image} alt={member.name} />
        </div>
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-500" />
        
        {/* Social Icons - Always rendered, just hidden */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
          {Object.entries(member.socials).map(([type, url]) => (
            <SocialIcon key={type} type={type} url={url} />
          ))}
        </div>
      </div>

      {/* Info Section */}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-1 group-hover:text-blue-600 transition-colors" style={{ fontFamily: 'Orbitron, sans-serif' }}>
          {member.name}
        </h3>
        <p className="text-blue-600 text-sm" style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 500, letterSpacing: '0.05em' }}>
          {member.role}
        </p>
      </div>
    </div>
  ));

  const TeamSection = ({ title, tag, members }) => {
    const filteredMembers = members.filter(m => m.tag === tag);
    const count = filteredMembers.length;

    const getGridClass = () => {
      if (count === 1) {
        return 'flex justify-center';
      } else if (count === 2) {
        return 'grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto';
      } else {
        return 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8';
      }
    };

    const getCardClass = () => {
      if (count === 1) {
        return 'w-full sm:w-80 md:w-96';
      }
      return '';
    };

    if (count === 0) return null;

    return (
      <div className="mb-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center" style={{ fontFamily: 'Orbitron, sans-serif' }}>
          <span className="text-blue-600">{title}</span>
        </h2>
        <div className={getGridClass()}>
          {filteredMembers.map((member) => (
            <div key={member.id} className={getCardClass()}>
              <MemberCard member={member} />
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Header {...headerProps} />
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden -mt-px">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />

        <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Our <span className="text-blue-600">Team</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto" style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 400, letterSpacing: '0.05em' }}>
              Meet the brilliant minds behind thrustMIT - passionate engineers, innovators, and dreamers who are literally reaching for the stars.
            </p>
          </div>

          {/* Team Sections */}
          <TeamSection title="Leadership" tag="leader" members={currentTeamMembers} />
          <TeamSection title="Aerodynamics" tag="aero" members={currentTeamMembers} />
          <TeamSection title="Avionics" tag="avionics" members={currentTeamMembers} />
          <TeamSection title="Payload" tag="payload" members={currentTeamMembers} />
          <TeamSection title="Propulsion" tag="propulsion" members={currentTeamMembers} />
          <TeamSection title="Structures" tag="structures" members={currentTeamMembers} />
          <TeamSection title="Management" tag="management" members={currentTeamMembers} />
          <TeamSection title="Faculty Advisors" tag="advisor" members={currentTeamMembers} />

          {/* Join Team CTA */}
          <div className="mt-20 text-center">
            <div className="inline-block bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-xl border border-blue-600/30 rounded-3xl p-8 md:p-12">
              <h3 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Want to <span className="text-blue-600">Join Us?</span>
              </h3>
              <p className="text-gray-400 text-lg mb-6 max-w-2xl mx-auto" style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 400 }}>
                We're always looking for passionate individuals who want to push the boundaries of rocket science
              </p>
              <button 
                onClick={() => {
                  if (headerProps && headerProps.onShowRecruitmentModal) {
                    headerProps.onShowRecruitmentModal();
                  } else if (onNavigateToJoinTeam) {
                    onNavigateToJoinTeam();
                  }
                }} 
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50" 
                style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 600 }}
              >
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      </section>
      <Footer 
        onNavigateHome={onNavigateHome}
        onScrollToSection={onScrollToSection}
        onNavigateToRocketWiki={onNavigateToRocketWiki}
        onNavigateToBlog={onNavigateToBlog}
      />
    </div>
  );
};

export default Team;
