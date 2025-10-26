import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { websiteInfo } from '../../data/website/info';
import { colors } from '../../data/colors/theme';
import { 
  FaCode,
  FaRss, 
  FaQuestionCircle, 
  FaEnvelope, 
  FaExternalLinkAlt,
  FaGlobe 
} from 'react-icons/fa';

const Footer: React.FC = () => {
  const { textPrimary, accent } = colors;

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-gray-900 border-t border-[#FD7E14]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          
          {/* Column 1 - Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#FD7E14] rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-lg">MD</span>
              </div>
              <h2 className="text-xl font-bold text-white">
                Metals.Dev
              </h2>
            </div>
            
            <div className="space-y-2">
              <p className="text-gray-400 text-sm">
                Reliable & High Performance
              </p>
              <p className="text-gray-400 text-sm">
                Metal Prices API and JSON
              </p>
              <p className="text-gray-400 text-sm">
                Currency Conversion JSON
              </p>
              <p className="text-gray-400 text-sm">
                API.
              </p>
            </div>
          </div>

          {/* Column 2 - About */}
          <div>
            <h3 className="text-white font-semibold mb-4">About</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/features" 
                  className="text-gray-400 text-sm hover:text-[#FD7E14] transition-colors flex items-center space-x-2 group"
                >
                  <span>Features</span>
                  <FaExternalLinkAlt className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/pricing" 
                  className="text-gray-400 text-sm hover:text-[#FD7E14] transition-colors flex items-center space-x-2 group"
                >
                  <span>Pricing</span>
                  <FaExternalLinkAlt className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/faqs" 
                  className="text-gray-400 text-sm hover:text-[#FD7E14] transition-colors flex items-center space-x-2 group"
                >
                  <span>FAQs</span>
                  <FaExternalLinkAlt className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 - Developer */}
          <div>
            <h3 className="text-white font-semibold mb-4 flex items-center space-x-2">
              <FaCode className="w-4 h-4 text-[#FD7E14]" />
              <span>Developer</span>
            </h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/documentation" 
                  className="text-gray-400 text-sm hover:text-[#FD7E14] transition-colors flex items-center space-x-2 group"
                >
                  <span>Documentation</span>
                  <FaExternalLinkAlt className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/symbols" 
                  className="text-gray-400 text-sm hover:text-[#FD7E14] transition-colors flex items-center space-x-2 group"
                >
                  <span>Symbols</span>
                  <FaExternalLinkAlt className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/api-status" 
                  className="text-gray-400 text-sm hover:text-[#FD7E14] transition-colors flex items-center space-x-2 group"
                >
                  <span>API Status</span>
                  <FaExternalLinkAlt className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 - Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/terms" 
                  className="text-gray-400 text-sm hover:text-[#FD7E14] transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link 
                  to="/privacy" 
                  className="text-gray-400 text-sm hover:text-[#FD7E14] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link 
                  to="/refund" 
                  className="text-gray-400 text-sm hover:text-[#FD7E14] transition-colors"
                >
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2025 Metals.Dev. All rights reserved.
          </div>
          
          <div className="flex items-center space-x-6">
            <Link 
              to="/contact" 
              className="text-gray-400 hover:text-[#FD7E14] transition-colors p-2"
              title="Contact"
            >
              <FaEnvelope className="w-4 h-4" />
            </Link>
            
            <Link 
              to="/rss" 
              className="text-gray-400 hover:text-[#FD7E14] transition-colors p-2"
              title="RSS Feed"
            >
              <FaRss className="w-4 h-4" />
            </Link>
            
            <Link 
              to="/sitemap" 
              className="text-gray-400 hover:text-[#FD7E14] transition-colors p-2"
              title="Sitemap"
            >
              <FaGlobe className="w-4 h-4" />
            </Link>
            
            <Link 
              to="/faqs" 
              className="text-gray-400 hover:text-[#FD7E14] transition-colors p-2"
              title="FAQs"
            >
              <FaQuestionCircle className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;