import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { websiteInfo } from '../data/website/info';
import { colors } from '../data/colors/theme';
import { FaCheck, FaPlus, FaMinus } from 'react-icons/fa';

// React Icons for features
import { 
  FaCode, 
  FaShieldAlt, 
  FaRocket, 
  FaLock, 
  FaDollarSign, 
  FaFileCode,
  FaHeadset,
  FaMoneyBillWave
} from 'react-icons/fa';

// Import language files
import enHome from '../data/text/en/home.json';
import zhHome from '../data/text/zh/home.json';
import jaHome from '../data/text/ja/home.json';
import esHome from '../data/text/es/home.json';

const languageMap = {
  en: enHome,
  zh: zhHome,
  ja: jaHome,
  es: esHome,
};

interface HomeContent {
  page1?: {
    title?: string;
    subtitle?: string;
    description?: string;
    features?: string[];
    cta1?: { text?: string; to?: string };
    cta2?: { text?: string; to?: string };
  };
  page2?: {
    title?: string;
    features?: Array<{
      icon?: string;
      title?: string;
      description?: string;
    }>;
  };
  page3?: {
    title?: string;
    subtitle?: string;
    features?: Array<{
      title?: string;
      description?: string;
    }>;
    cta?: { text?: string; to?: string };
  };
  page4?: {
    title?: string;
    subtitle?: string;
    faqs?: Array<{
      question?: string;
      answer?: string;
    }>;
  };
}

const Home: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const defaultContent = languageMap.en as HomeContent;
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const pageContent = useMemo<HomeContent>(() => {
    return languageMap[currentLanguage?.code as keyof typeof languageMap] || defaultContent;
  }, [currentLanguage?.code]);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  // Feature icons mapping
  const featureIcons = {
    code: FaCode,
    shield: FaShieldAlt,
    rocket: FaRocket,
    lock: FaLock,
    dollar: FaDollarSign,
    file: FaFileCode,
    headset: FaHeadset,
    money: FaMoneyBillWave
  };

  return (
    <div className="overflow-x-hidden bg-black">
      {/* Page 1 - Hero Section */}
      <section className="min-h-screen flex items-center py-20 px-6 lg:px-8 bg-gradient-to-br from-black to-gray-900">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Content */}
          <div className="text-white">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            >
              {pageContent.page1?.title || "Enterprise Grade Real-time Metal Price & Currency Conversion API"}
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-[#FD7E14] mb-8"
            >
              {pageContent.page1?.subtitle || "Built for developers by developers. Accurate & reliable source for Spot Prices of Precious & Industrial Metals."}
            </motion.p>

            {/* Features with check marks */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-4 mb-8"
            >
              {(pageContent.page1?.features || [
                "Live Feed of Gold, Silver, Platinum & Palladium Spot Prices",
                "Real-time prices from leading Authorities & Markets",
                "Access to 5+ years of Historical Precious Metal Prices",
                "170+ Currency Conversion Rates",
                "Detailed API documentation & straightforward structure",
                "Get started for free. No credit card required"
              ]).map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <FaCheck className="w-5 h-5 text-[#FD7E14] flex-shrink-0" />
                  <span className="text-gray-300">{feature}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                to={pageContent.page1?.cta1?.to || "/get-started"}
                className="bg-[#FD7E14] hover:bg-[#e66a0f] text-black px-8 py-4 rounded-lg font-semibold text-center transition-colors"
              >
                {pageContent.page1?.cta1?.text || "Get Started Free"}
              </Link>
              <Link
                to={pageContent.page1?.cta2?.to || "/documentation"}
                className="border border-gray-600 hover:border-[#FD7E14] text-white px-8 py-4 rounded-lg font-semibold text-center transition-colors"
              >
                {pageContent.page1?.cta2?.text || "View Documentation"}
              </Link>
            </motion.div>
          </div>

          {/* Right Side - API Example Code */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gray-900 rounded-2xl p-6 shadow-2xl border border-gray-700"
          >
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="text-green-400 font-mono text-sm">
                <div className="mb-2">GET https://api.metals.dev/v1/latest</div>
                <div className="text-gray-400">{`{`}</div>
                <div className="ml-4 text-yellow-300">"status": <span className="text-green-400">"success"</span>,</div>
                <div className="ml-4 text-yellow-300">"currency": <span className="text-green-400">"USD"</span>,</div>
                <div className="ml-4 text-yellow-300">"unit": <span className="text-green-400">"toz"</span>,</div>
                <div className="ml-4 text-yellow-300">"metals": {`{`}</div>
                <div className="ml-8 text-yellow-300">"gold": <span className="text-blue-400">1929.15</span>,</div>
                <div className="ml-8 text-yellow-300">"silver": <span className="text-blue-400">22.99</span>,</div>
                <div className="ml-8 text-yellow-300">"platinum": <span className="text-blue-400">921.398</span></div>
                <div className="ml-4 text-yellow-300">{`}`},</div>
                <div className="ml-4 text-yellow-300">"timestamp": <span className="text-green-400">"2023-07-04T09:01:04.744Z"</span></div>
                <div className="text-gray-400">{`}`}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <hr className="border-gray-700" />

      {/* Page 2 - Why Choose Us */}
      <section className="py-20 px-6 lg:px-8 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {pageContent.page2?.title || "Why Metals.Dev?"}
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Not just affordable. Rich in features.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(pageContent.page2?.features || [
              {
                icon: "code",
                title: "Built for Developers",
                description: "Developer friendly API with detailed documentation, code examples and easy to understand structure."
              },
              {
                icon: "shield",
                title: "Trusted Sources",
                description: "Data sourced from leading financial data providers, authorities, exchanges, and banks."
              },
              {
                icon: "rocket",
                title: "Powerful & Scalable",
                description: "High performance API with guaranteed availability, scalability and responds within milliseconds."
              },
              {
                icon: "lock",
                title: "Bank-Level Security",
                description: "Encrypted using bank-grade 256-bit SSL encryption for secure connections."
              },
              {
                icon: "dollar",
                title: "Extremely Affordable",
                description: "No charges for the first 100 requests per month. Premium plans starting from $1.49/month."
              },
              {
                icon: "file",
                title: "Intuitive JSON API",
                description: "Simple-to-use API makes integration easier for any use case, whether you're a developer or not."
              },
              {
                icon: "headset",
                title: "Dedicated Support",
                description: "Customer-first support team always available and happy to assist you."
              },
              {
                icon: "money",
                title: "Moneyback Guarantee",
                description: "Cancel within 15 days and get a full refund. No questions asked."
              }
            ]).map((feature, index) => {
              const IconComponent = featureIcons[feature.icon as keyof typeof featureIcons] || FaCode;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-[#FD7E14] transition-all duration-300"
                >
                  <div className="w-16 h-16 bg-[#FD7E14] rounded-2xl flex items-center justify-center mb-6">
                    <IconComponent className="w-8 h-8 text-black" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <hr className="border-gray-700" />

      {/* Page 3 - Shopify Integration */}
      <section className="py-20 px-6 lg:px-8 bg-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Content */}
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-4xl font-bold text-white mb-6"
            >
              Live Gold Price Editor for Shopify
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-300 mb-8"
            >
              Easily sell precious metal products online with our ready-made solution for Shopify websites selling jewelry, bullions & coins.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6 mb-8"
            >
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-[#FD7E14] rounded-full flex items-center justify-center flex-shrink-0">
                  <FaCheck className="w-4 h-4 text-black" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Live Price Updates</h4>
                  <p className="text-gray-300">Automatically update all product prices based on spot market prices</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-[#FD7E14] rounded-full flex items-center justify-center flex-shrink-0">
                  <FaCheck className="w-4 h-4 text-black" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Formula Based Pricing</h4>
                  <p className="text-gray-300">Customizable formula system to calculate prices to suit your needs</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-[#FD7E14] rounded-full flex items-center justify-center flex-shrink-0">
                  <FaCheck className="w-4 h-4 text-black" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Stop Loss Price</h4>
                  <p className="text-gray-300">Set the lowest allowed price for products in case the market drops</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-[#FD7E14] rounded-full flex items-center justify-center flex-shrink-0">
                  <FaCheck className="w-4 h-4 text-black" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Metal Price Bar</h4>
                  <p className="text-gray-300">Showcase Gold, Silver and Platinum prices on your Shopify website</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center space-x-8 mb-6"
            >
              <div>
                <div className="text-2xl font-bold text-[#FD7E14]">$15.99</div>
                <div className="text-gray-400">/ month</div>
              </div>
              <div className="text-[#FD7E14] font-semibold">3 days free trial included</div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Link
                to="/shopify-app"
                className="bg-[#FD7E14] hover:bg-[#e66a0f] text-black px-8 py-4 rounded-lg font-semibold inline-block transition-colors"
              >
                Try Shopify App Free
              </Link>
            </motion.div>
          </div>

          {/* Right Side - Feature Cards */}
          <div className="grid grid-cols-1 gap-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="bg-gray-800 p-6 rounded-2xl border border-gray-700"
            >
              <div className="w-12 h-12 bg-[#FD7E14] rounded-xl flex items-center justify-center mb-4">
                <FaRocket className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Easy Integration</h3>
              <p className="text-gray-300">Seamlessly integrate with your existing Shopify store in minutes</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-gray-800 p-6 rounded-2xl border border-gray-700"
            >
              <div className="w-12 h-12 bg-[#FD7E14] rounded-xl flex items-center justify-center mb-4">
                <FaShieldAlt className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Real-time Updates</h3>
              <p className="text-gray-300">Prices update automatically based on live market data</p>
            </motion.div>
          </div>
        </div>
      </section>

      <hr className="border-gray-700" />

      {/* Page 4 - FAQs */}
      <section className="py-20 px-6 lg:px-8 bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {pageContent.page4?.title || "Frequently Asked Questions"}
            </h2>
            <p className="text-xl text-gray-400">
              {pageContent.page4?.subtitle || "For assistance, you can always contact our support. But here are the answers to common questions."}
            </p>
          </motion.div>

          <div className="space-y-4">
            {(pageContent.page4?.faqs || [
              {
                question: "What is Metals.Dev API?",
                answer: "Metals.Dev API is an enterprise-grade real-time metal price and currency conversion API that provides accurate spot prices for precious and industrial metals from trusted sources."
              },
              {
                question: "Can I try the API for free without a credit card?",
                answer: "Yes, you can get started for free with 100 requests per month without providing any credit card information."
              },
              {
                question: "How do quotas work?",
                answer: "Each plan comes with a monthly request quota. The free plan includes 100 requests per month, while paid plans offer higher limits starting from 10,000 requests."
              },
              {
                question: "What happens when the quota is exhausted?",
                answer: "When your monthly quota is exhausted, you'll need to upgrade your plan or wait until the next billing cycle. We'll notify you before you reach your limit."
              },
              {
                question: "Can I upgrade or downgrade my plan?",
                answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately and are prorated accordingly."
              }
            ]).map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-gray-700 transition-colors"
                >
                  <span className="text-lg font-semibold text-white pr-4">
                    {faq.question}
                  </span>
                  {openFaqIndex === index ? (
                    <FaMinus className="w-5 h-5 text-[#FD7E14] flex-shrink-0" />
                  ) : (
                    <FaPlus className="w-5 h-5 text-[#FD7E14] flex-shrink-0" />
                  )}
                </button>
                {openFaqIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="px-6 pb-6"
                  >
                    <p className="text-gray-300 leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;