import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: 'What services do you offer?',
      answer: 'We provide full-service digital solutions including Brand Strategy, UX/UI Design, Web Development (Vite, React, Next.js), SEO Audits, Social Media Assets, and custom 3D experiences with Three.js.'
    },
    {
      question: 'How much does a digital project cost?',
      answer: 'Pricing depends entirely on scope, complexity, and specific requirements. We offer bespoke pricing models matching your exact needs, from simple high-fidelity landing pages to complex corporate systems. Contact us for a detailed breakdown.'
    },
    {
      question: 'How long does a standard website take?',
      answer: 'A standard custom website usually takes between 3 to 6 weeks from initial design research to final deployment. Highly interactive sites containing custom 3D webGL graphics or GSAP animations may require additional refinement.'
    },
    {
      question: 'Do you offer post-launch support and maintenance?',
      answer: 'Yes! We provide continuous optimization, website hosting setup, accessibility testing, and content management updates. We ensure your application runs efficiently with minimal load latency.'
    }
  ];

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-24 border-b border-gray-200 dark:border-obsidian-900/50">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header Block */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-mint mb-3 block">
            FAQ
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-4 leading-tight">
            FREQUENTLY ASKED QUESTIONS.
          </h2>
          <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
            Find answers to common questions about our design systems, timelines, pricing models, and development processes.
          </p>
        </div>

        {/* Accordions */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? 'border-mint/35 bg-mint/5 dark:bg-mint/5 shadow-[0_4px_20px_rgba(0,255,127,0.03)]'
                    : 'border-gray-200 dark:border-obsidian-900 bg-glass-light dark:bg-glass-dark hover:border-mint/20'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between p-6 text-left font-bold text-gray-900 dark:text-white focus:outline-none focus:text-mint transition-colors"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span className="text-base md:text-lg pr-4">{faq.question}</span>
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 dark:bg-obsidian-900 flex items-center justify-center border border-gray-200 dark:border-obsidian-800 text-gray-500 group-hover:text-mint transition-colors">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                
                {/* Expandable Panel */}
                <div
                  id={`faq-answer-${index}`}
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-60 border-t border-gray-150 dark:border-obsidian-900/50' : 'max-h-0'
                  }`}
                >
                  <p className="p-6 text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed font-normal text-left">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
