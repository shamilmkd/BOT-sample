import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function FeaturedWork() {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Design', 'Development', 'Brand'];

  const projects = [
    {
      title: 'Ostello Identity',
      category: 'Design',
      img: 'https://images.unsplash.com/photo-1541462608141-2ff580dd0e4e?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Virtual Reality Hub',
      category: 'Development',
      img: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Sias Safety Systems',
      category: 'Brand',
      img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Lavender Cosmetics',
      category: 'Design',
      img: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Civic X Dashboard',
      category: 'Development',
      img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Eco Living Architecture',
      category: 'Brand',
      img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    }
  ];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <section
      id="blog"
      className="py-24 border-b border-gray-200 dark:border-obsidian-900/50"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 text-left gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-mint mb-3 block">
              Featured Work
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-2 leading-tight">
              OUR LATEST CREATIVE RELEASES.
            </h2>
            <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 max-w-xl">
              Discover a handpicked collection of our most impact-driven products, responsive websites, and custom interfaces.
            </p>
          </div>

          {/* Filter Navigation */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-mint ${
                  filter === cat
                    ? 'bg-mint border-mint text-obsidian-950 shadow-[0_4px_12px_rgba(0,255,127,0.3)]'
                    : 'border-gray-200 dark:border-obsidian-900 text-gray-600 dark:text-gray-400 hover:text-mint hover:border-mint/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={`${project.title}-${index}`}
              className="group relative rounded-2xl overflow-hidden glass-light dark:glass-dark border border-gray-200/50 dark:border-obsidian-900 shadow-md aspect-[4/3] flex flex-col justify-end"
            >
              {/* Image */}
              <img
                src={project.img}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 z-0"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10 opacity-70 group-hover:opacity-90 transition-opacity" />

              {/* Content Panel */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between items-start z-20 pointer-events-none">
                <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-mint border border-mint/30 bg-obsidian-950/80">
                  {project.category}
                </span>

                <div className="w-full flex items-end justify-between pointer-events-auto">
                  <div className="text-left text-white">
                    <h3 className="text-xl font-bold tracking-wide group-hover:text-mint transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-semibold">
                      View Case Study
                    </p>
                  </div>

                  <div className="w-10 h-10 rounded-full bg-mint text-obsidian-950 flex items-center justify-center shadow-lg transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
