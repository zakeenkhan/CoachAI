import React from 'react';
import { Twitter, Linkedin, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">CareerCoach</h3>
            <p className="text-slate-300 text-sm">
              AI-powered career coaching to help you discover your purpose and build your dream career.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold mb-4 text-slate-200">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold mb-4 text-slate-200">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-300 hover:text-white transition-colors" aria-label="Twitter">
                <Twitter className="h-5 w-5 text-amber-400" />
              </a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5 text-amber-400" />
              </a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors" aria-label="GitHub">
                <Github className="h-5 w-5 text-amber-400" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-700 mt-8 pt-8 text-center text-sm text-slate-300">
          <p>&copy; {new Date().getFullYear()} CareerCoach. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;