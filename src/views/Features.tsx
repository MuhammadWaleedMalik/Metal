import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { websiteInfo } from '../data/website/info';
import { colors } from '../data/colors/theme';
import { 
  FaCode, 
  FaShieldAlt, 
  FaRocket, 
  FaLock, 
  FaDollarSign, 
  FaFileCode,
  FaHeadset,
  FaMoneyBillWave,
  FaChartLine,
  FaGlobe,
  FaHistory,
  FaCheckCircle
} from 'react-icons/fa';

// Import language files
import enFeatures from '../data/text/en/features.json';
import zhFeatures from '../data/text/zh/features.json';
import jaFeatures from '../data/text/ja/features.json';
import esFeatures from '../data/text/es/features.json';

const languageMap = {
  en: enFeatures,
  zh: zhFeatures,
  ja: jaFeatures,
  es: esFeatures,
};

interface FeaturesContent {
  hero: {
    title: string;
    subtitle: string;
    description: string;
    cta: { text: string; to: string };
  };
  features: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
  shopify: {
    title: string;
    subtitle: string;
    features: Array<{
      title: string;
      description: string;
    }>;
    price: string;
    trial: string;
    cta: { text: string; to: string };
  };
}

const Features: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const defaultContent = languageMap.en as FeaturesContent;

  const pageContent = languageMap[currentLanguage?.code as keyof typeof languageMap] || defaultContent;

  // Feature icons mapping
  const featureIcons = {
    code: FaCode,
    shield: FaShieldAlt,
    rocket: FaRocket,
    lock: FaLock,
    dollar: FaDollarSign,
    file: FaFileCode,
    headset: FaHeadset,
    money: FaMoneyBillWave,
    chart: FaChartLine,
    globe: FaGlobe,
    history: FaHistory,
    check: FaCheckCircle
  };

  return (
    <div className="overflow-x-hidden bg-black">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center py-20 px-6 lg:px-8 bg-gradient-to-br from-black to-gray-900">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Content */}
          <div className="text-white">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            >
              {pageContent.hero.title || "Enterprise Grade Real-time Metal Price & Currency Conversion API"}
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-[#FD7E14] mb-8"
            >
              {pageContent.hero.subtitle || "Built for developers by developers. Accurate & reliable source for Spot Prices of Precious & Industrial Metals."}
            </motion.p>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-gray-300 mb-8 text-lg"
            >
              {pageContent.hero.description || "Discover our comprehensive features designed for seamless integration and high performance."}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Link
                to={pageContent.hero.cta.to || "/get-started"}
                className="bg-[#FD7E14] hover:bg-[#e66a0f] text-black px-8 py-4 rounded-lg font-semibold inline-block transition-colors"
              >
                {pageContent.hero.cta.text || "Get Started Free"}
              </Link>
            </motion.div>
          </div>

          {/* Right Side - API Example */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gray-900 rounded-2xl p-6 shadow-2xl border border-gray-700"
          >
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="text-green-400 font-mono text-sm">
                <div className="mb-2 text-white">GET https://api.metals.dev/v1/latest</div>
                <div className="text-gray-400">{`{`}</div>
                <div className="ml-4 text-yellow-300">"status": <span className="text-green-400">"success"</span>,</div>
                <div className="ml-4 text-yellow-300">"currency": <span className="text-green-400">"USD"</span>,</div>
                <div className="ml-4 text-yellow-300">"unit": <span className="text-green-400">"toz"</span>,</div>
                <div className="ml-4 text-yellow-300">"metals": {`{`}</div>
                <div className="ml-8 text-yellow-300">"gold": <span className="text-blue-400">1929.15</span>,</div>
                <div className="ml-8 text-yellow-300">"silver": <span className="text-blue-400">22.99</span>,</div>
                <div className="ml-8 text-yellow-300">"platinum": <span className="text-blue-400">921.398</span></div>
                <div className="ml-4 text-yellow-300">{`}`},</div>
                <div className="ml-4 text-yellow-300">"currencies": {`{`}</div>
                <div className="ml-8 text-yellow-300">"GBP": <span className="text-blue-400">1.26962</span>,</div>
                <div className="ml-4 text-yellow-300">{`}`},</div>
                <div className="ml-4 text-yellow-300">"timestamp": <span className="text-green-400">"2023-07-04T09:01:04.744Z"</span></div>
                <div className="text-gray-400">{`}`}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <hr className="border-gray-700" />

      {/* Features Grid */}
      <section className="py-20 px-6 lg:px-8 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Why Choose Metals.Dev?
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Not just affordable. Rich in features for developers and businesses.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(pageContent.features || [
              {
                icon: "code",
                title: "Built for Developers",
                description: "Developer friendly API with detailed documentation, code examples and easy to understand structure."
              },
              {
                icon: "shield",
                title: "Trusted Sources",
                description: "Data sourced from leading financial data providers, authorities, exchanges, and banks like LBMA, LME, MCX."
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
                icon: "history",
                title: "Historical Data Access",
                description: "Access to 5+ years of historical precious metal prices for comprehensive analysis."
              },
              {
                icon: "globe",
                title: "170+ Currency Rates",
                description: "Real-time conversion rates for 170+ currencies including GBP, EUR, JPY and more."
              },
              {
                icon: "chart",
                title: "28+ Metal Prices",
                description: "Live spot prices for Gold, Silver, Platinum, Palladium and 28+ other precious & industrial metals."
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
              },
              {
                icon: "check",
                title: "60-Second Delay Max",
                description: "Enterprise-grade solution with maximum 60-second delay for highly accurate real-time data."
              }
            ]).map((feature, index) => {
              const IconComponent = featureIcons[feature.icon as keyof typeof featureIcons] || FaCode;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-[#FD7E14] transition-all duration-300 hover:bg-gray-750"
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

      {/* Shopify Integration Section */}
      <section className="py-20 px-6 lg:px-8 bg-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Content */}
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-4xl font-bold text-white mb-6"
            >
              {pageContent.shopify.title || "Live Gold Price Editor for Shopify"}
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-300 mb-8"
            >
              {pageContent.shopify.subtitle || "Easily sell precious metal products online with our ready-made solution for Shopify websites selling jewelry, bullions & coins."}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6 mb-8"
            >
              {(pageContent.shopify.features || [
                {
                  title: "Live Price Updates",
                  description: "Automatically update all product prices based on spot market prices"
                },
                {
                  title: "Formula Based Pricing",
                  description: "Customizable formula system to calculate prices to suit your needs"
                },
                {
                  title: "Stop Loss Price",
                  description: "Set the lowest allowed price for products in case the market drops"
                },
                {
                  title: "Metal Price Bar",
                  description: "Showcase Gold, Silver and Platinum prices on your Shopify website"
                }
              ]).map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-[#FD7E14] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <FaCheckCircle className="w-4 h-4 text-black" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">{feature.title}</h4>
                    <p className="text-gray-300">{feature.description}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center space-x-8 mb-6"
            >
              <div>
                <div className="text-2xl font-bold text-[#FD7E14]">{pageContent.shopify.price || "$15.99"}</div>
                <div className="text-gray-400">/ month</div>
              </div>
              <div className="text-[#FD7E14] font-semibold">{pageContent.shopify.trial || "3 days free trial included"}</div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Link
                to={pageContent.shopify.cta.to || "/shopify-app"}
                className="bg-[#FD7E14] hover:bg-[#e66a0f] text-black px-8 py-4 rounded-lg font-semibold inline-block transition-colors"
              >
                {pageContent.shopify.cta.text || "Try Shopify App Free"}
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
                <FaChartLine className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Real-time Updates</h3>
              <p className="text-gray-300">Prices update automatically based on live market data</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gray-800 p-6 rounded-2xl border border-gray-700"
            >
              <div className="w-12 h-12 bg-[#FD7E14] rounded-xl flex items-center justify-center mb-4">
                <FaGlobe className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Global Markets</h3>
              <p className="text-gray-300">Support for multiple exchanges and currencies worldwide</p>
            </motion.div>
          </div>
        </div>
      </section>

      <hr className="border-gray-700" />

      {/* CTA Section */}
      <section className="py-20 px-6 lg:px-8 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-white mb-6"
          >
            Ready to Get Started?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-300 mb-8"
          >
            Join thousands of developers using Metals.Dev for reliable metal price data.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/get-started"
              className="bg-[#FD7E14] hover:bg-[#e66a0f] text-black px-8 py-4 rounded-lg font-semibold inline-block transition-colors"
            >
              Start Free Trial
            </Link>
            <Link
              to="/documentation"
              className="border border-gray-600 hover:border-[#FD7E14] text-white px-8 py-4 rounded-lg font-semibold inline-block transition-colors"
            >
              View Documentation
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Features;