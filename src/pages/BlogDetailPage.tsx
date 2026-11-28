import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Layers,
  MessageSquare,
  FileWarning
} from 'lucide-react';
import { BLOG_POSTS } from '../data/blog';
import { SERVICES } from '../data/services';
import { COMPANY_INFO } from '../data/company';
import SEO from '../components/common/SEO';

interface BlogDetailPageProps {
  onOpenQuoteModal: (serviceId?: string) => void;
}

function renderInlineBold(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#082757]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function BlogDetailPage({ onOpenQuoteModal }: BlogDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();

  const post = BLOG_POSTS.find((p) => p.slug === slug || p.id === slug);

  const primaryPhone = COMPANY_INFO.phones[0];
  const whatsappNumber = primaryPhone.raw.replace('+', '');
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    post
      ? `Hello Epifanio Global Services Limited. I read your guide "${post.title}" and would like to discuss roof waterproofing for my property.`
      : 'Hello Epifanio Global Services Limited. I would like to discuss roof waterproofing services.'
  )}`;

  if (!post) {
    return (
      <div className="bg-[#F8FAFC] text-[#4F575B]">
        <SEO
          title="Article Not Found | Epifanio Global Services Limited"
          description="The requested roofing or waterproofing guide could not be found. Browse published waterproofing guides from Epifanio Global Services Limited."
          canonicalPath={`/blog/${slug ?? ''}`}
          noIndex={true}
        />

        <section className="bg-[#082757] text-white py-16 md:py-20 border-b border-[#315E8C]/40">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 text-xs font-tech text-[#F9DA14] uppercase tracking-wider font-semibold"
            >
              <Link to="/" className="text-slate-300 hover:text-white transition-colors">
                Home
              </Link>
              <span className="text-slate-400">/</span>
              <Link to="/blog" className="text-slate-300 hover:text-white transition-colors">
                Blog
              </Link>
              <span className="text-slate-400">/</span>
              <span className="text-white">Article Not Found</span>
            </nav>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold uppercase text-white leading-tight">
              Article Not Found
            </h1>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white border border-[#D3DCE5] rounded-sm p-8 sm:p-10 text-center space-y-5 shadow-sm">
              <div className="w-12 h-12 rounded-sm bg-[#F8FAFC] border border-[#D3DCE5] flex items-center justify-center text-[#082757] mx-auto">
                <FileWarning className="w-6 h-6" />
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl uppercase font-bold text-[#082757]">
                This Guide Is Not Available
              </h2>
              <p className="text-sm sm:text-base text-[#4F575B] leading-relaxed max-w-xl mx-auto">
                The article link you followed may be outdated or mistyped. Explore all published roofing and waterproofing guides from Epifanio Global Services Limited, or view our services directly.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/blog"
                  className="px-6 py-3 bg-[#082757] hover:bg-[#0C326E] text-white font-tech font-bold uppercase tracking-wider text-xs sm:text-sm rounded-sm transition-colors inline-flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4 text-[#F9DA14]" /> Back to All Guides
                </Link>
                <Link
                  to="/services"
                  className="px-6 py-3 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] font-tech font-bold uppercase tracking-wider text-xs sm:text-sm rounded-sm transition-colors"
                >
                  Explore Services
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const relatedServices = SERVICES.filter((s) =>
    post.relatedServiceSlugs.includes(s.slug)
  );
  const relatedPosts = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 2);

  const breadcrumbs = [
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` }
  ];

  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : COMPANY_INFO.website;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    image: `${origin}${post.coverImage}`,
    datePublished: post.publishedDate,
    author: {
      '@type': 'Organization',
      name: COMPANY_INFO.name,
      url: COMPANY_INFO.website
    },
    publisher: {
      '@type': 'Organization',
      name: COMPANY_INFO.name,
      logo: {
        '@type': 'ImageObject',
        url: `${origin}/assets/epifanio/epifanio-logo-clean.png`
      }
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${origin}/blog/${post.slug}`
    }
  };

  const blocks = post.content.split('\n\n');

  return (
    <div className="bg-[#F8FAFC] text-[#4F575B]">
      <SEO
        title={post.seoTitle || post.title}
        description={post.seoDescription || post.excerpt}
        canonicalPath={`/blog/${post.slug}`}
        ogType="article"
        schema={articleSchema}
        breadcrumbs={breadcrumbs}
      />

      {/* 1. Article Hero */}
      <section className="relative bg-[#082757] text-white py-16 md:py-20 border-b border-[#315E8C]/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <nav
            aria-label="Breadcrumb"
            className="inline-flex flex-wrap items-center gap-2 text-xs font-tech text-[#F9DA14] uppercase tracking-wider font-semibold"
          >
            <Link to="/" className="text-slate-300 hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-slate-400">/</span>
            <Link to="/blog" className="text-slate-300 hover:text-white transition-colors">
              Blog
            </Link>
            <span className="text-slate-400">/</span>
            <span className="text-white line-clamp-1">{post.title}</span>
          </nav>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#315E8C]/40 border border-[#315E8C] text-xs font-tech text-[#F9DA14] uppercase tracking-wider font-semibold rounded-sm">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{post.category}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold uppercase text-white leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-tech text-slate-300">
            <span className="text-white font-semibold">
              By {post.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#F9DA14]" /> {post.publishedDate}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#F9DA14]" /> {post.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* 2. Article Body */}
      <section className="py-14 md:py-16 border-b border-[#D3DCE5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Cover Image */}
          <figure className="bg-white border border-[#D3DCE5] rounded-sm overflow-hidden shadow-sm">
            <div className="aspect-16/9 overflow-hidden bg-[#0E1724]">
              <img
                src={post.coverImage}
                alt={post.coverImageAlt}
                width={1200}
                height={896}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="px-4 py-2.5 bg-[#F8FAFC] border-t border-[#D3DCE5] text-xs text-[#4F575B] flex flex-wrap items-center justify-between gap-2">
              <span>{post.coverImageAlt}</span>
              <span className="font-tech uppercase text-[11px] font-semibold text-[#315E8C]">
                Illustrative waterproofing reference
              </span>
            </figcaption>
          </figure>

          {/* Main Editorial Card */}
          <article className="bg-white border border-[#D3DCE5] rounded-sm p-6 sm:p-10 shadow-sm space-y-5 text-sm sm:text-base text-[#4F575B] leading-relaxed">
            {blocks.map((block, idx) => {
              const trimmed = block.trim();
              if (!trimmed) return null;

              if (trimmed.startsWith('## ')) {
                return (
                  <h2
                    key={idx}
                    className="text-2xl sm:text-3xl font-heading font-bold uppercase text-[#082757] pt-4 pb-2 border-b border-[#D3DCE5] first:pt-0"
                  >
                    {trimmed.slice(3)}
                  </h2>
                );
              }

              if (trimmed.startsWith('### ')) {
                return (
                  <h3
                    key={idx}
                    className="text-xl font-heading font-bold uppercase text-[#315E8C] pt-2"
                  >
                    {trimmed.slice(4)}
                  </h3>
                );
              }

              if (trimmed.startsWith('---')) {
                return <hr key={idx} className="border-[#D3DCE5] my-6" />;
              }

              if (trimmed.startsWith('- ')) {
                const listItems = trimmed
                  .split('\n')
                  .map((line) => line.trim())
                  .filter((line) => line.startsWith('- '));

                return (
                  <ul
                    key={idx}
                    className="space-y-2.5 pl-5 list-disc marker:text-[#082757]"
                  >
                    {listItems.map((item, itemIdx) => (
                      <li key={itemIdx} className="leading-relaxed">
                        {renderInlineBold(item.slice(2))}
                      </li>
                    ))}
                  </ul>
                );
              }

              // Mixed heading + paragraph/list inside one block if any
              if (trimmed.includes('\n- ')) {
                const [lead, ...rest] = trimmed.split('\n');
                const bullets = rest
                  .map((l) => l.trim())
                  .filter((l) => l.startsWith('- '));
                return (
                  <div key={idx} className="space-y-3">
                    {lead.startsWith('### ') ? (
                      <h3 className="text-xl font-heading font-bold uppercase text-[#315E8C] pt-2">
                        {lead.slice(4)}
                      </h3>
                    ) : (
                      <p className="leading-relaxed">{renderInlineBold(lead)}</p>
                    )}
                    <ul className="space-y-2.5 pl-5 list-disc marker:text-[#082757]">
                      {bullets.map((b, bIdx) => (
                        <li key={bIdx} className="leading-relaxed">
                          {renderInlineBold(b.slice(2))}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              }

              if (trimmed.startsWith('### ') || trimmed.includes('\n')) {
                const lines = trimmed.split('\n');
                if (lines[0].startsWith('### ')) {
                  return (
                    <div key={idx} className="space-y-2 pt-2">
                      <h3 className="text-xl font-heading font-bold uppercase text-[#315E8C]">
                        {lines[0].slice(4)}
                      </h3>
                      <p className="leading-relaxed">
                        {renderInlineBold(lines.slice(1).join(' '))}
                      </p>
                    </div>
                  );
                }
              }

              return (
                <p key={idx} className="leading-relaxed">
                  {renderInlineBold(trimmed)}
                </p>
              );
            })}
          </article>

          {/* Publisher / Enquiry Callout */}
          <div className="bg-white border border-[#D3DCE5] rounded-sm p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
            <div className="space-y-1.5">
              <span className="text-xs font-tech uppercase tracking-wider text-[#315E8C] font-bold block">
                Published By
              </span>
              <h3 className="font-heading text-2xl uppercase font-bold text-[#082757]">
                {COMPANY_INFO.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#4F575B]">
                Roofing and waterproofing solutions based at {COMPANY_INFO.address.fullFormatted}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenQuoteModal(relatedServices[0]?.id)}
                className="px-6 py-3 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] font-tech font-bold uppercase tracking-wider text-xs transition-colors rounded-sm cursor-pointer whitespace-nowrap"
              >
                REQUEST A FREE QUOTE
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 bg-[#25D366] hover:bg-[#1EBE5B] text-[#082757] font-tech font-bold uppercase tracking-wider text-xs transition-colors rounded-sm inline-flex items-center gap-2 whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" /> WHATSAPP US
              </a>
            </div>
          </div>

          {/* Related Waterproofing Services */}
          {relatedServices.length > 0 && (
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-2 text-[#082757]">
                <Layers className="w-5 h-5 text-[#315E8C]" />
                <h2 className="font-heading text-2xl sm:text-3xl uppercase font-bold">
                  Related Waterproofing Services
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedServices.map((service) => (
                  <Link
                    key={service.id}
                    to={`/services/${service.slug}`}
                    className="p-5 bg-white border border-[#D3DCE5] hover:border-[#082757] rounded-sm transition-colors group flex flex-col justify-between shadow-sm"
                  >
                    <div>
                      <span className="text-[11px] font-tech uppercase text-[#315E8C] font-bold block">
                        {service.category}
                      </span>
                      <h3 className="font-heading text-xl uppercase font-bold text-[#082757] group-hover:text-[#315E8C] mt-1 leading-snug">
                        {service.title}
                      </h3>
                      <p className="text-xs text-[#4F575B] mt-2 line-clamp-3 leading-relaxed">
                        {service.shortDescription}
                      </p>
                    </div>
                    <span className="text-xs font-tech text-[#082757] font-bold uppercase flex items-center gap-1 mt-4">
                      View Service <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-heading text-2xl sm:text-3xl uppercase font-bold text-[#082757]">
                  More Waterproofing Guides
                </h2>
                <Link
                  to="/blog"
                  className="text-xs font-tech font-bold uppercase text-[#315E8C] hover:text-[#082757] inline-flex items-center gap-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> All Articles
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {relatedPosts.map((rel) => (
                  <Link
                    key={rel.id}
                    to={`/blog/${rel.slug}`}
                    className="p-6 bg-white border border-[#D3DCE5] hover:border-[#315E8C] rounded-sm transition-all group block shadow-sm"
                  >
                    <span className="text-[11px] font-tech text-[#315E8C] font-bold uppercase block">
                      {rel.category}
                    </span>
                    <h3 className="font-heading text-xl uppercase font-bold text-[#082757] group-hover:text-[#315E8C] mt-1 leading-snug">
                      {rel.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4F575B] mt-2 line-clamp-2 leading-relaxed">
                      {rel.excerpt}
                    </p>
                    <span className="text-xs font-tech text-[#082757] font-bold uppercase flex items-center gap-1 mt-4">
                      Read Guide <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Conversion Section */}
      <section className="py-16 bg-[#0E1724] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <span className="text-xs font-tech uppercase tracking-widest text-[#F9DA14] font-bold block">
            Epifanio Global Services Limited • {COMPANY_INFO.brandTagline}
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold uppercase text-white">
            Need Advice on a Specific Roof or Leak?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Share your property location and roof condition to discuss appropriate waterproofing options and arrange an inspection.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenQuoteModal(relatedServices[0]?.id)}
              className="px-7 py-3.5 bg-[#F9DA14] hover:bg-[#E5C70E] text-[#082757] font-tech font-bold uppercase tracking-wider text-sm transition-colors rounded-sm shadow-lg cursor-pointer"
            >
              REQUEST A FREE QUOTE
            </button>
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
