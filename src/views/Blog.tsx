import { FaCheckCircle } from 'react-icons/fa';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaSearch, 
  FaTag, 
  FaCalendarAlt, 
  FaClock, 
  FaArrowRight, 
  FaQuoteLeft,
  FaShareAlt,
  FaBookmark
} from 'react-icons/fa';
import { useLanguage } from '../contexts/LanguageContext';

// Sample blog data based on Metals.Dev content
const blogPosts = [
  {
    id: 1,
    title: "How Real-time Gold Prices Can Transform Your Trading Strategy",
    excerpt: "Discover how integrating live gold price feeds from trusted sources like LBMA and LME can give you a competitive edge in precious metals trading.",
    date: "2025-10-15",
    readTime: "5 min read",
    tags: ["Gold API", "Trading", "Real-time Data"],
    image: "/images/blog-gold-trading.jpg",
    author: "API Expert",
    featured: true
  },
  {
    id: 2,
    title: "Building a Currency Converter with Metals.Dev API: A Step-by-Step Guide",
    excerpt: "Learn how to create a robust currency conversion tool using our 170+ currency rates endpoint. Perfect for developers building fintech apps.",
    date: "2025-10-12",
    readTime: "8 min read",
    tags: ["Currency API", "Development", "Fintech"],
    image: "/images/blog-currency-converter.jpg",
    author: "Dev Team",
    featured: false
  },
  {
    id: 3,
    title: "Why Bank-Level Security Matters for Financial APIs",
    excerpt: "Explore the importance of 256-bit SSL encryption and how Metals.Dev ensures your trading data stays secure from endpoint to application.",
    date: "2025-10-08",
    readTime: "6 min read",
    tags: ["Security", "API", "Finance"],
    image: "/images/blog-security.jpg",
    author: "Security Lead",
    featured: false
  },
  {
    id: 4,
    title: "From Spot Prices to Shopify: Automating Precious Metal E-commerce",
    excerpt: "See how our Live Gold Price Editor app can automatically update your jewelry store prices based on real-time market data.",
    date: "2025-10-05",
    readTime: "7 min read",
    tags: ["Shopify", "E-commerce", "Automation"],
    image: "/images/blog-shopify-integration.jpg",
    author: "E-commerce Specialist",
    featured: true
  },
  {
    id: 5,
    title: "Understanding LBMA Gold Prices: AM vs PM Fixes Explained",
    excerpt: "A deep dive into London's gold market and how our API delivers both AM and PM fix prices for accurate trading decisions.",
    date: "2025-09-28",
    readTime: "4 min read",
    tags: ["LBMA", "Gold", "Market Analysis"],
    image: "/images/blog-lbma-gold.jpg",
    author: "Market Analyst",
    featured: false
  },
  {
    id: 6,
    title: "Scaling Your App with High-Performance Metal Price APIs",
    excerpt: "Learn why response times under 100ms matter for high-frequency trading apps and how our API handles millions of requests daily.",
    date: "2025-09-25",
    readTime: "9 min read",
    tags: ["Performance", "Scalability", "API Design"],
    image: "/images/blog-performance.jpg",
    author: "Tech Architect",
    featured: false
  }
];

const Blogs: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState("grid"); // "grid" or "list"
  const [filteredPosts, setFilteredPosts] = useState(blogPosts);

  // Filter posts based on search and tags
  useEffect(() => {
    let filtered = blogPosts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTags = selectedTags.length === 0 || 
                         selectedTags.every(tag => post.tags.includes(tag));
      return matchesSearch && matchesTags;
    });
    setFilteredPosts(filtered);
  }, [searchTerm, selectedTags]);

  // Get unique tags
  const allTags = Array.from(new Set(blogPosts.flatMap(post => post.tags)));

  // Hero Section
  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-black/80 via-gray-900/70 to-black/90"
          style={{
            backgroundImage: "url('/images/blog-hero-bg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center text-white max-w-4xl mx-auto px-6"
        >
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-[#FD7E14] to-white bg-clip-text text-transparent"
          >
            Metals.Dev Blog
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto"
          >
            Insights on precious metals trading, API development, and financial technology innovations
          </motion.p>
        </motion.div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Sidebar - Filters */}
          <motion.aside 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1 space-y-8"
          >
            {/* Search Bar */}
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
              <div className="relative">
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-900 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-[#FD7E14] focus:ring-2 focus:ring-[#FD7E14]/20 transition-colors"
                />
              </div>
            </div>

            {/* View Mode Toggle */}
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
              <h3 className="text-white font-semibold mb-4 flex items-center space-x-2">
                <FaClock className="w-4 h-4 text-[#FD7E14]" />
                <span>View Mode</span>
              </h3>
              <div className="flex space-x-2">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`flex-1 p-3 rounded-xl transition-all ${
                    viewMode === "grid" 
                      ? "bg-[#FD7E14] text-black font-semibold" 
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  Grid
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`flex-1 p-3 rounded-xl transition-all ${
                    viewMode === "list" 
                      ? "bg-[#FD7E14] text-black font-semibold" 
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  List
                </button>
              </div>
            </div>

            {/* Tags Filter */}
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
              <h3 className="text-white font-semibold mb-4 flex items-center space-x-2">
                <FaTag className="w-4 h-4 text-[#FD7E14]" />
                <span>Filter by Tags</span>
              </h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {allTags.map((tag) => (
                  <motion.button
                    key={tag}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setSelectedTags(prev => 
                        prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
                      );
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-sm transition-all ${
                      selectedTags.includes(tag)
                        ? "bg-[#FD7E14] text-black font-medium"
                        : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                    }`}
                  >
                    <span>{tag}</span>
                    {selectedTags.includes(tag) && (
                      <FaCheckCircle className="w-4 h-4" />
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Recent Posts */}
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
              <h3 className="text-white font-semibold mb-4">Recent Posts</h3>
              <ul className="space-y-3">
                {blogPosts.slice(0, 3).map((post) => (
                  <li key={post.id} className="space-y-2">
                    <div className="text-xs text-gray-400 flex items-center space-x-2">
                      <FaCalendarAlt className="w-3 h-3" />
                      <span>{post.date}</span>
                    </div>
                    <h4 className="text-sm font-medium text-white hover:text-[#FD7E14] transition-colors line-clamp-2">
                      {post.title}
                    </h4>
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>

          {/* Main Content Area */}
          <motion.main 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-3 space-y-8"
          >
            {/* Featured Posts */}
            <AnimatePresence>
              {blogPosts.filter(post => post.featured).map((post) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  className="group"
                >
                  <div className="relative overflow-hidden rounded-2xl bg-gray-800 border border-gray-700">
                    <div 
                      className="h-64 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                      style={{ backgroundImage: `url(${post.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <div className="flex items-center space-x-2 text-sm text-[#FD7E14] mb-2">
                        {post.tags.slice(0, 2).map((tag, i) => (
                          <span key={i} className="px-2 py-1 bg-[#FD7E14]/20 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h2 className="text-2xl font-bold mb-3 leading-tight line-clamp-2">
                        {post.title}
                      </h2>
                      <p className="text-gray-300 mb-4 line-clamp-2">{post.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-400">
                          <div className="flex items-center space-x-1">
                            <FaCalendarAlt className="w-4 h-4" />
                            <span>{post.date}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <FaClock className="w-4 h-4" />
                            <span>{post.readTime}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity">
                          <FaShareAlt className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
                          <FaBookmark className="w-5 h-5 text-gray-400 hover:text-[#FD7E14] cursor-pointer" />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>

            {/* Regular Posts Grid/List */}
            <div className={`grid gap-8 ${
              viewMode === "grid" 
                ? "grid-cols-1 md:grid-cols-2" 
                : "grid-cols-1"
            }`}>
              {filteredPosts.filter(post => !post.featured).map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`group bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden ${
                    viewMode === "list" ? "flex" : ""
                  }`}
                >
                  {viewMode === "grid" && (
                    <div className="h-48 bg-cover bg-center group-hover:scale-105 transition-transform duration-300 flex-shrink-0"
                         style={{ backgroundImage: `url(${post.image})` }} />
                  )}
                  
                  <div className={`${viewMode === "list" ? "flex-1 p-6" : "p-6"} ${viewMode === "list" ? "flex flex-col justify-between" : ""}`}>
                    <div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.slice(0, 3).map((tag, i) => (
                          <span key={i} className="px-3 py-1 bg-gray-700 text-[#FD7E14] text-xs rounded-full font-medium">
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <h3 className={`font-bold mb-3 hover:text-[#FD7E14] transition-colors line-clamp-2 ${
                        viewMode === "grid" ? "text-xl" : "text-2xl"
                      }`}>
                        {post.title}
                      </h3>
                      
                      <p className={`text-gray-300 mb-4 line-clamp-3 ${viewMode === "grid" ? "text-sm" : "text-base"}`}>
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <span className="flex items-center space-x-1">
                          <FaCalendarAlt className="w-4 h-4" />
                          <span>{post.date}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <FaClock className="w-4 h-4" />
                          <span>{post.readTime}</span>
                        </span>
                        <span className="text-white font-medium">by {post.author}</span>
                      </div>
                      
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center space-x-2 text-[#FD7E14] hover:text-white transition-colors group/read-more"
                      >
                        <span>Read More</span>
                        <FaArrowRight className="w-4 h-4 group-hover/read-more:translate-x-1 transition-transform" />
                      </motion.button>
                    </div>
                  </div>

                  {viewMode === "list" && (
                    <div className="w-48 h-full bg-cover bg-center flex-shrink-0"
                         style={{ backgroundImage: `url(${post.image})` }} />
                  )}
                </motion.article>
              ))}
            </div>

            {/* Pagination */}
            {filteredPosts.length > 6 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-center items-center space-x-2 mt-16"
              >
                <button className="p-3 bg-gray-800 hover:bg-gray-700 rounded-xl border border-gray-700 text-white transition-colors">
                  Previous
                </button>
                <div className="flex space-x-1">
                  {[1, 2, 3].map((page) => (
                    <button
                      key={page}
                      className={`p-3 rounded-xl transition-colors ${
                        page === 2 
                          ? "bg-[#FD7E14] text-black font-semibold" 
                          : "bg-gray-800 hover:bg-gray-700 text-white"
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <button className="p-3 bg-gray-800 hover:bg-gray-700 rounded-xl border border-gray-700 text-white transition-colors">
                  Next
                </button>
              </motion.div>
            )}
          </motion.main>
        </div>
      </div>

      {/* Newsletter Signup */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-gray-900 rounded-2xl border border-gray-700 p-8 lg:p-12 mt-20 mx-6 lg:mx-0"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center space-x-2 bg-[#FD7E14]/10 text-[#FD7E14] px-4 py-2 rounded-full mb-6"
          >
            <FaQuoteLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Stay Updated</span>
          </motion.div>
          
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Get the Latest API Insights
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Subscribe to receive monthly updates on precious metals markets, API improvements, and developer tutorials.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-[#FD7E14] focus:ring-2 focus:ring-[#FD7E14]/20 transition-colors"
            />
            <button className="px-8 py-4 bg-[#FD7E14] hover:bg-[#e66a0f] text-black font-semibold rounded-xl transition-colors whitespace-nowrap">
              Subscribe Now
            </button>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Blogs;