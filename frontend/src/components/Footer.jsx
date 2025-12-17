import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Footer = () => {
  const getIcon = (iconName) => {
    const IconComponent = Icons?.[iconName] || Icons.HelpCircle;
    return IconComponent;
  };

  return (
    <footer className="bg-white/30 backdrop-blur-md border-t border-white/20 mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <Icons.Activity className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                FitFlow
              </span>
            </Link>
            <p className="text-gray-600 max-w-md">
              Your comprehensive fitness platform for calisthenics training, live classes, and AI-powered form analysis.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/exercise-library" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Exercise Library
                </Link>
              </li>
              <li>
                <Link to="/live-classes" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Live Classes
                </Link>
              </li>
              <li>
                <Link to="/ai-form-analysis" className="text-gray-600 hover:text-blue-600 transition-colors">
                  AI Form Analysis
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center">
          <p className="text-gray-600">
            © 2024 FitFlow. All rights reserved. Built for calisthenics enthusiasts worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;