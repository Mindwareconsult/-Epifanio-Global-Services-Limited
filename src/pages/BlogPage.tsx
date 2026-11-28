import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight, BookOpen, MessageSquare } from 'lucide-react';
import { BLOG_POSTS } from '../data/blog';
import { COMPANY_INFO } from '../data/company';
import SEO from '../components/common/SEO';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    ...Array.from(new Set(BLOG_POSTS.map((post) => post.category)))
  ];

  const filteredPosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

  const primaryPhone = COMPANY_INFO.phones[0];
  const whatsappNumber = primaryPhone.raw.replace('+', '');
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hello Epifanio Global Services Limited. I read one of your roof waterproofing guides and would like to discuss my roof requirements.'
  )}`;

  const breadcrumbs = [{ name: 'Blog', path: '/blog' }];

  return (
    <div className="bg-[#F8FAFC] text-[#4F575B]">
      <SEO
        title="Roofing & Waterproofing Guides | Epifanio Global Services Limited"
        description="Practical guides from Epifanio Global Services Limited on bituminous sheet membrane installation, flat roof waterproofing, roof leak causes, surface preparation, and terrace protection in Nigeria."
        canonicalPath="/blog"
        breadcrumbs={breadcrumbs}
      />

      {/* 1. Hero Section */}
      <section className="relative bg-[#082757] text-white py-16 md:py-24 border-b border-[#315E8C]/40 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 text-xs font-tech text-[#F9DA14] uppercase tracking-wider font-semibold"
            >
              <Link to="/" className="text-slate-300 hover:text-white transition-colors">
                Home
              </Link>
              <span className="text-slate-400">/</span>
              <span className="text-white">Blog</span>
            </nav>

            <span className="inline-flex items-center gap-1.5 text-xs font-tech uppercase tracking-widest text-[#F9DA14] font-semibold">
              <BookOpen className="w-3.5 h-3.5" />
              Waterproofing Knowledge &amp; Practical Guidance
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold uppercase text-white leading-none tracking-tight">
              Roofing &amp; Waterproofing Guides
            </h1>

            <p className="text-base sm:text-lg text-slate-200 font-sans leading-relaxed max-w-2xl">
              Helpful articles covering roof waterproofing in Nigeria, bituminous sheet membranes, causes of flat roof leakage, concrete roof considerations, surface preparation, and terrace protection.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Filter Bar */}
      <section className="bg-white border-b border-[#D3DCE5] sticky top-[65px] sm:top-[69px] md:top-[102px] lg:top-[106px] z-20 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between overflow-x-auto gap-4">
          <div className="flex items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-tech uppercase tracking-wider rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#082757] text-[#F9DA14] font-bold'
                    : 'bg-[#F8FAFC] text-[#4F575B] border border-[#D3DCE5] hover:text-[#082757] hover:border-[#315E8C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <span className="text-xs font-tech text-[#315E8C] font-semibold hidden sm:block whitespace-nowrap">
            Showing {filteredPosts.length} of {BLOG_POSTS.length} Guides
          </span>
        </div>
      </section>

      {/* 3. Articles Grid */}
      <section className="py-16 md:py-20 bg-[#F8FAFC] border-b border-[#D3DCE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white border border-[#D3DCE5] hover:border-[#315E8C] rounded-sm overflow-hidden flex flex-col justify-between group transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <div>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="block relative aspect-16/10 overflow-hidden bg-[#0E1724] border-b border-[#D3DCE5]"
                  >
                    <img
                      src={post.coverImage}
                      alt={post.coverImageAlt}
                      width={1200}
                      height={896}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#082757]/90 text-[10px] font-tech text-[#F9DA14] uppercase font-bold rounded-sm">
                      {post.category}
                    </div>
                  </Link>

                  <div className="p-6">
                    <div className="flex items-center gap-4 text-xs font-tech text-[#315E8C] mb-2.5">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> {post.publishedDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {post.readTime}
                      </span>
                    </div>

                    <h2 className="font-heading text-2xl uppercase font-bold text-[#082757] group-hover:text-[#315E8C] transition-colors leading-tight">
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>

                    <p className="text-sm text-[#4F575B] mt-2.5 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-[#D3DCE5] bg-[#F8FAFC]/60 flex items-center justify-between">
                  <span className="text-xs text-[#4F575B] font-medium truncate pr-2">
                    {post.author}
                  </span>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="text-xs font-tech text-[#082757] group-hover:text-[#315E8C] font-bold uppercase flex items-center gap-1 whitespace-nowrap"
                  >
                    Read More <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Conversion Section */}
      <section className="py-16 md:py-20 bg-[#0E1724] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <span className="text-xs font-tech uppercase tracking-widest text-[#F9DA14] font-bold block">
            Epifanio Global Services Limited • Lagos, Nigeria
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-white">
            Have Questions About Your Roof or Terrace?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Explore our six waterproofing services or speak directly with our team about your roof condition and waterproofing options.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/services"
              className="px-7 py-3.5 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm transition-colors rounded-sm shadow-lg"
            >
              EXPLORE OUR SERVICES
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 bg-[#25D366] hover:bg-[#1EBE5B] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm transition-colors rounded-sm flex items-center gap-2 shadow-lg"
            >
              <MessageSquare className="w-4 h-4" />
              CHAT WITH US ON WHATSAPP
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
