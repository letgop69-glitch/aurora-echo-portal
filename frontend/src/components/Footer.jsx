import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

function Footer({ links = [] }) {
  const defaultLinks = [
    { label: 'Programs', route: '/programs' },
    { label: 'Exercises', route: '/exercises' },
    { label: 'Skills', route: '/skills' },
    { label: 'Progress', route: '/progress' },
    { label: 'Profile', route: '/profile' }
  ];

  const footerLinks = links.length > 0 ? links : defaultLinks;

  const currentYear = new Date().getFullYear();

  const Icon = ({ name, ...props }) => {
    const LucideIcon = Icons?.[name] || Icons.HelpCircle;
    return <LucideIcon {...props} />;
  };

  const socialLinks = [
    { name: 'Instagram', icon: 'Instagram', href: '#' },
    { name: 'Twitter', icon: 'Twitter', href: '#' },
    { name: 'Youtube', icon: 'Youtube', href: '#' }
  ];

  const legalLinks = [
    { label: 'Privacy Policy', route: '/privacy' },
    { label: 'Terms of Service', route: '/terms' },
    { label: 'Cookie Policy', route: '/cookies' }
  ];

  return (
    <footer className="relative bg-[#0a0a0c] border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-t from-[#5E6AD2]/5 to-transparent pointer-events-none" />
      
      <div className="relative max-w-[1400px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-4">
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-white hover:text-[#5E6AD2] transition-colors duration-250"
              style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
            >
              <Icon name="Dumbbell" className="w-7 h-7 text-[#5E6AD2]" />
              <span>Skill Calisthenics</span>
            </Link>
            
            <p 
              className="mt-4 text-white/50 text-sm leading-relaxed max-w-xs"
              style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
            >
              Master bodyweight training with structured programs, progressive skill development, and intelligent progress tracking.
            </p>
            
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-[#5E6AD2]/20 hover:shadow-[0_0_20px_rgba(94,106,210,0.4)] transition-all duration-250"
                >
                  <Icon name={social.icon} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          
          <div className="md:col-span-3">
            <h3 
              className="text-xs font-semibold uppercase tracking-wider text-white/30 mb-4"
              style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
            >
              Navigation
            </h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.route}>
                  <Link
                    to={link.route}
                    className="text-sm text-white/60 hover:text-white hover:translate-x-1 transition-all duration-250 inline-flex items-center gap-2 group"
                    style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
                  >
                    <span className="w-1 h-1 rounded-full bg-[#5E6AD2] opacity-0 group-hover:opacity-100 transition-opacity duration-250" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="md:col-span-3">
            <h3 
              className="text-xs font-semibold uppercase tracking-wider text-white/30 mb-4"
              style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
            >
              Resources
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/tutorials"
                  className="text-sm text-white/60 hover:text-white hover:translate-x-1 transition-all duration-250 inline-flex items-center gap-2 group"
                  style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
                >
                  <span className="w-1 h-1 rounded-full bg-[#5E6AD2] opacity-0 group-hover:opacity-100 transition-opacity duration-250" />
                  Tutorials
                </Link>
              </li>
              <li>
                <Link
                  to="/community"
                  className="text-sm text-white/60 hover:text-white hover:translate-x-1 transition-all duration-250 inline-flex items-center gap-2 group"
                  style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
                >
                  <span className="w-1 h-1 rounded-full bg-[#5E6AD2] opacity-0 group-hover:opacity-100 transition-opacity duration-250" />
                  Community
                </Link>
              </li>
              <li>
                <Link
                  to="/support"
                  className="text-sm text-white/60 hover:text-white hover:translate-x-1 transition-all duration-250 inline-flex items-center gap-2 group"
                  style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
                >
                  <span className="w-1 h-1 rounded-full bg-[#5E6AD2] opacity-0 group-hover:opacity-100 transition-opacity duration-250" />
                  Support
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-sm text-white/60 hover:text-white hover:translate-x-1 transition-all duration-250 inline-flex items-center gap-2 group"
                  style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
                >
                  <span className="w-1 h-1 rounded-full bg-[#5E6AD2] opacity-0 group-hover:opacity-100 transition-opacity duration-250" />
                  Blog
                </Link>
              </li>
            </ul>
          </div>
          
          <div className="md:col-span-2">
            <h3 
              className="text-xs font-semibold uppercase tracking-wider text-white/30 mb-4"
              style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
            >
              Legal
            </h3>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.route}>
                  <Link
                    to={link.route}
                    className="text-sm text-white/60 hover:text-white hover:translate-x-1 transition-all duration-250 inline-flex items-center gap-2 group"
                    style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
                  >
                    <span className="w-1 h-1 rounded-full bg-[#5E6AD2] opacity-0 group-hover:opacity-100 transition-opacity duration-250" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-white/5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p 
              className="text-xs text-white/30"
              style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
            >
              © {currentYear} Skill Calisthenics. All rights reserved.
            </p>
            
            <div className="flex items-center gap-6">
              <span 
                className="text-xs text-white/30 flex items-center gap-2"
                style={{ fontFeatureSettings: "'cv02','cv03','cv04','cv11'" }}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                All systems operational
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
