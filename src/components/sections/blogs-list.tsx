import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, User, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

// --- Types ---

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  slug: string;
  imageAlt: string;
}

// --- Mock Data ---

const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'A Warm and Stylish Family Home in Bengaluru with a Modern Minimalist Touch',
    excerpt: 'This space beautifully demonstrates how understated luxury can be both visually striking and yet have a comforting vibe. Explore how we blended earthy tones with modern aesthetics.',
    date: 'March 08, 2025',
    author: 'Spaces and Stories Interiors',
    category: 'Residential',
    slug: 'warm-stylish-home-bengaluru',
    imageAlt: 'Interior view of a warm and stylish living room in Bengaluru'
  },
  {
    id: '2',
    title: '10 Dining Room Ideas For Your Next Plate To Palette Transformation',
    excerpt: 'One of the contenders of astutely minimal dining room ideas and designed by Vedika and Aman of Spaces and Stories Interiors. Discover layouts that spark conversation.',
    date: 'August 13, 2024',
    author: 'Team Spaces and Stories',
    category: 'Guides',
    slug: '10-dining-room-ideas',
    imageAlt: 'Modern minimalist dining room setup with wooden furniture'
  },
  {
    id: '3',
    title: 'Biophilic Design: bringing the outdoors in for a serene living experience',
    excerpt: 'Incorporating natural elements into your home is more than just a trend—it is a lifestyle. Learn how to use plants, natural light, and organic textures.',
    date: 'July 22, 2024',
    author: 'Vedika Modi',
    category: 'Trends',
    slug: 'biophilic-design-trends',
    imageAlt: 'Living room with abundant indoor plants and natural light'
  },
  {
    id: '4',
    title: 'The revival of traditional Indian craftsmanship in modern homes',
    excerpt: 'We explore how traditional Indian artisanal techniques are finding their way back into contemporary interior design, creating spaces with soul and history.',
    date: 'June 15, 2024',
    author: 'Aman Thakur',
    category: 'Design Heritage',
    slug: 'traditional-craftsmanship-modern-homes',
    imageAlt: 'Room showcasing traditional Indian art pieces and handcrafted furniture'
  },
  {
    id: '5',
    title: 'Maximizing small spaces: innovative storage solutions for urban apartments',
    excerpt: 'Living in the city often means compromising on space. Our experts share their favorite hidden storage hacks and multi-functional furniture ideas.',
    date: 'May 30, 2024',
    author: 'Spaces and Stories Interiors',
    category: 'Tips & Tricks',
    slug: 'maximizing-small-spaces',
    imageAlt: 'Compact apartment bedroom with built-in storage solutions'
  },
  {
    id: '6',
    title: 'Color Psychology: Choosing the right palette for your mental well-being',
    excerpt: 'Colors have a profound impact on our mood. Understand the psychology behind warm neutrals, calming blues, and energizing yellows for your home.',
    date: 'April 12, 2024',
    author: 'Team Spaces and Stories',
    category: 'Wellness',
    slug: 'color-psychology-home',
    imageAlt: 'Charts of color palettes and a relaxing blue-themed bedroom'
  }
];

// --- Components ---

const BlogCard = ({ post }: { post: BlogPost }) => {
  return (
    <article className="group flex flex-col h-full bg-[var(--color-card)] rounded-lg overflow-hidden border border-[var(--color-border)] shadow-sm hover:shadow-[0_8px_16px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300">
      {/* Image Placeholder */}
      <Link href={`/blogs/${post.slug}`} className="relative h-60 w-full bg-[#f0ebe8] overflow-hidden">
         {/* Using a placeholder visual since no real assets were provided */}
        <div className="absolute inset-0 flex items-center justify-center text-[var(--color-accent-light-taupe)] bg-[var(--color-secondary)]">
          <span className="sr-only">{post.imageAlt}</span>
          <svg className="w-12 h-12 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        {/* Hover overlay effect */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Link>
      
      <div className="flex flex-col flex-grow p-6">
        {/* Meta Info */}
        <div className="flex items-center justify-between text-[13px] text-[var(--color-text-secondary)] mb-3 font-[family-name:var(--font-body)]">
          <div className="flex items-center gap-2">
            <span className="uppercase tracking-wider font-medium text-[var(--color-primary)]">{post.category}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            <span>{post.date}</span>
          </div>
        </div>

        {/* Title */}
        <Link href={`/blogs/${post.slug}`} className="block mb-3">
          <h3 className="font-[family-name:var(--font-display)] text-[22px] leading-snug font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors duration-200">
            {post.title}
          </h3>
        </Link>
        
        {/* Excerpt */}
        <p className="font-[family-name:var(--font-body)] text-[15px] leading-relaxed text-[var(--color-text-secondary)] line-clamp-3 mb-6 flex-grow">
          {post.excerpt}
        </p>

        {/* Footer / Author */}
        <div className="mt-auto pt-4 border-t border-[var(--color-border)] flex items-center justify-between">
           <div className="flex items-center gap-2 text-[13px] text-[var(--color-text-primary)] font-medium">
              <User className="w-3.5 h-3.5 text-[var(--color-muted)]" />
              <span>{post.author}</span>
           </div>
           
           <Link href={`/blogs/${post.slug}`} className="inline-flex items-center text-[13px] font-semibold uppercase tracking-wider text-[var(--color-primary)] hover:text-[var(--color-button-hover)] transition-colors">
              Read Article <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
           </Link>
        </div>
      </div>
    </article>
  );
};

const Pagination = () => {
  return (
    <div className="flex items-center justify-center gap-2 mt-16 font-[family-name:var(--font-body)]">
      <button 
        disabled 
        className="flex items-center justify-center w-10 h-10 rounded text-[var(--color-text-secondary)] hover:bg-[var(--color-secondary)] hover:text-[var(--color-text-primary)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        aria-label="Previous page"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      
      <button className="flex items-center justify-center w-10 h-10 rounded bg-[var(--color-primary)] text-white font-medium shadow-md">
        1
      </button>
      <button className="flex items-center justify-center w-10 h-10 rounded text-[var(--color-text-primary)] hover:bg-[var(--color-secondary)] transition-colors">
        2
      </button>
      <button className="flex items-center justify-center w-10 h-10 rounded text-[var(--color-text-primary)] hover:bg-[var(--color-secondary)] transition-colors">
        3
      </button>
      <span className="flex items-center justify-center w-10 h-10 text-[var(--color-text-secondary)]">...</span>
      <button className="flex items-center justify-center w-10 h-10 rounded text-[var(--color-text-primary)] hover:bg-[var(--color-secondary)] transition-colors">
        8
      </button>

      <button 
        className="flex items-center justify-center w-10 h-10 rounded text-[var(--color-text-primary)] hover:bg-[var(--color-secondary)] transition-colors"
        aria-label="Next page"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};

export default function BlogsList() {
  return (
    <section className="py-20 md:py-24 bg-[var(--color-background)]">
      <div className="container mx-auto px-5 md:px-8 lg:px-10 max-w-[1200px]">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="font-[family-name:var(--font-display)] text-[42px] md:text-[52px] font-semibold text-[var(--color-text-primary)] mb-4 leading-[1.2]">
            Our Stories
          </h2>
          <p className="font-[family-name:var(--font-body)] text-[16px] text-[var(--color-text-secondary)] leading-relaxed">
            Insights, trends, and stories from the world of interior design. Explore our latest thoughts on creating bespoke homes.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {BLOG_POSTS.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        {/* Navigation */}
        <Pagination />
      </div>
    </section>
  );
}