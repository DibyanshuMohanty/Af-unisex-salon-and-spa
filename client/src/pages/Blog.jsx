import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';

const Blog = () => {
  const posts = [
    {
      title: "The Ultimate Guide to Pre-Bridal Skin Care",
      excerpt: "Getting married soon? Here is a month-by-month breakdown of the treatments you need for that perfect glow.",
      image: "/images/blog_skincare.jpg",
      category: "Skin Care",
      date: "Oct 12, 2026",
      readTime: "5 min read"
    },
    {
      title: "Balayage vs. Highlights: What's Right For You?",
      excerpt: "Confused about hair coloring techniques? We break down the differences to help you choose your next look.",
      image: "/images/blog_hairstyling.jpg",
      category: "Hair Styling",
      date: "Sep 28, 2026",
      readTime: "4 min read"
    },
    {
      title: "Why Keratin Treatments Are a Game Changer",
      excerpt: "Struggling with frizzy hair? Discover how a professional Keratin treatment can save your mornings.",
      image: "/images/blog_haircare.jpg",
      category: "Hair Care",
      date: "Sep 15, 2026",
      readTime: "6 min read"
    },
    {
      title: "Top 5 Benefits of Regular Deep Tissue Massages",
      excerpt: "It's not just about relaxation. Learn how deep tissue massages improve circulation and relieve chronic pain.",
      image: "/images/blog_massage.jpg",
      category: "Wellness",
      date: "Aug 30, 2026",
      readTime: "3 min read"
    }
  ];

  return (
    <div className="bg-luxury-black min-h-screen pb-20">
      {/* Hero */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden mb-16">
        <div className="absolute inset-0 z-0">
          <img src="/images/salon1.jpg" alt="Blog" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-4 mt-20">
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-luxury-gold mb-4">The Style Journal</h1>
          <p className="text-luxury-white text-lg font-poppins max-w-2xl mx-auto">Tips, trends, and expert advice from our master stylists.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {posts.map((post, idx) => (
            <article key={idx} className="bg-luxury-gray-dark rounded-2xl overflow-hidden border border-white/5 hover:border-luxury-gold/30 transition-all duration-300 group">
              <div className="h-64 overflow-hidden relative">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 left-4 bg-luxury-gold text-luxury-black px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  {post.category}
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center text-xs text-gray-500 mb-4 font-poppins">
                  <span>{post.date}</span>
                  <span className="mx-2">•</span>
                  <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {post.readTime}</span>
                </div>
                <h2 className="text-2xl font-playfair font-bold text-luxury-white mb-3 group-hover:text-luxury-gold transition-colors">{post.title}</h2>
                <p className="text-gray-400 font-poppins text-sm leading-relaxed mb-6 h-10">{post.excerpt}</p>
                <button className="flex items-center text-luxury-gold text-sm font-semibold hover:text-luxury-white transition-colors">
                  Read Article <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
