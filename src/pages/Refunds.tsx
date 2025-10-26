import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DollarSign, Clock, ShieldCheck, MessageCircle, CheckCircle } from 'lucide-react';
import { websiteInfo } from '../data/website/info';
import { useLanguage } from '../contexts/LanguageContext';
import { colors } from '../data/colors/theme';

// Import language files statically
import enRefunds from '../data/text/en/refunds.json';
import zhRefunds from '../data/text/zh/refunds.json';
import jaRefunds from '../data/text/ja/refunds.json';
import esRefunds from '../data/text/es/refunds.json';

// Create a language map
const languageMap = {
  en: enRefunds,
  zh: zhRefunds,
  ja: jaRefunds,
  es: esRefunds,
};

interface RefundsContent {
  title: string;
  subtitle: string;
  content: string[];
  sections: {
    title: string;
    content: string;
  }[];
}

const Refunds: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const [visibleSections, setVisibleSections] = useState<boolean[]>(new Array(5).fill(true));

  // Get page content directly, default to English
  const pageContent = languageMap[currentLanguage.code as keyof typeof languageMap] || languageMap.en;

  // Section icons
  const sectionIcons = [
    <DollarSign size={30} className={`text-[#FD7E14]`} />,
    <Clock size={30} className={`text-[#FD7E14]`} />,
    <ShieldCheck size={30} className={`text-[#FD7E14]`} />,
    <MessageCircle size={30} className={`text-[#FD7E14]`} />,
    <CheckCircle size={30} className={`text-[#FD7E14]`} />,
  ];

  // Handle dismissing a section
  const handleDismiss = (index: number) => {
    setVisibleSections((prev) => {
      const newVisible = [...prev];
      newVisible[index] = false;
      return newVisible;
    });
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section 
        className="relative min-h-[50vh] flex items-center justify-center px-6 py-20 bg-cover bg-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url('/images/finance-refunds-bg.jpg')`
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="text-center max-w-5xl mx-auto"
        >
          <h1
            className="text-4xl md:text-6xl font-extrabold text-white mb-5 tracking-tight"
            style={{ textShadow: '2px 2px 10px rgba(0, 0, 0, 0.9)' }}
            aria-label={pageContent.title.replace('{websiteName}', websiteInfo.name)}
          >
            {pageContent.title.replace('{websiteName}', websiteInfo.name)}
          </h1>
          <p
            className="text-lg md:text-xl text-gray-100 font-medium max-w-3xl mx-auto"
            style={{ textShadow: '1px 1px 5px rgba(0, 0, 0, 0.7)' }}
          >
            {pageContent.subtitle.replace('{websiteName}', websiteInfo.name)}
          </p>
        </motion.div>
      </section>

      {/* Refunds Sections - Timeline Style */}
      <section className="py-24 px-6 relative bg-gray-900">
        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-[#FD7E14] opacity-30"></div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-4xl font-bold text-center mb-20 text-white"
          >
            Refund Policy for {websiteInfo.name}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gray-800 rounded-2xl shadow-lg p-8 mb-16 relative z-10 border"
            style={{ borderColor: '#FD7E14' }}
          >
            {pageContent.content.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="text-base mb-5 leading-relaxed text-gray-300"
              >
                {paragraph.replace('{websiteName}', websiteInfo.name)}
              </motion.p>
            ))}
          </motion.div>
          <AnimatePresence>
            {pageContent.sections.map((section, index) => (
              visibleSections[index] && (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, transition: { duration: 0.4 } }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`relative bg-gray-800 rounded-2xl shadow-lg p-6 mb-8 border z-10 ${index % 2 === 0 ? 'mr-auto' : 'ml-auto'} w-full md:w-5/12`}
                  style={{ borderColor: '#FD7E14' }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-[#FD7E14] rounded-full z-20" style={{ [index % 2 === 0 ? 'right' : 'left']: '-1rem' }}></div>
                  <button
                    onClick={() => handleDismiss(index)}
                    className="absolute top-3 right-3 text-gray-500 hover:text-[#FD7E14] transition-colors"
                    aria-label="Dismiss section"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                  <div className="flex items-start space-x-4">
                    {sectionIcons[index]}
                    <div>
                      <h3 className="text-lg font-semibold mb-2 text-white">
                        {section.title.replace('{websiteName}', websiteInfo.name)}
                      </h3>
                      <p className="text-sm leading-relaxed text-gray-300">
                        {section.content.replace('{websiteName}', websiteInfo.name)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            ))}
          </AnimatePresence>
          {/* Refunds Consent Banner */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16 bg-gray-800 rounded-2xl shadow-lg p-8 relative z-10 border"
            style={{ borderColor: '#FD7E14' }}
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <p className="text-base md:text-lg font-medium text-white">
                {currentLanguage.code === 'ja'
                  ? 'リファンドポリシーに同意することで、{websiteName}のサービスを安心して利用できます。'
                  : currentLanguage.code === 'zh'
                  ? '同意我们的退款政策以安全使用{websiteName}的服务。'
                  : `By agreeing to our Refund Policy, you can confidently use ${websiteInfo.name} services with peace of mind.`}
              </p>
              <div className="flex space-x-4">
                <button
                  className="px-6 py-2 rounded-lg border font-medium transition-colors hover:bg-[#FD7E1420]"
                  style={{ borderColor: '#FD7E14', color: '#FD7E14' }}
                >
                  {currentLanguage.code === 'ja' ? '詳細' : currentLanguage.code === 'zh' ? '详情' : 'Details'}
                </button>
                <button
                  className="px-6 py-2 rounded-lg text-black font-medium transition-opacity hover:opacity-90"
                  style={{ backgroundColor: '#FD7E14' }}
                >
                  {currentLanguage.code === 'ja' ? '同意する' : currentLanguage.code === 'zh' ? '接受' : 'Accept'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Refunds;