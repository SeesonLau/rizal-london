import { newsItems } from '@/lib/data/news';
import { NewsItem } from '@/lib/types';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NewsFromHomePage() {
  const badNews = newsItems.filter((n: NewsItem) => n.type === 'bad');
  const goodNews = newsItems.filter((n: NewsItem) => n.type === 'good');

  return (
    <div className="min-h-screen flex items-center">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Header */}
          <div className="lg:col-span-1">
            <Link 
              href="/thematic" 
              className="inline-flex items-center text-sepia-200 hover:text-sepia-100 mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Themes
            </Link>
            
            <h1 className="text-4xl font-display font-bold mb-4 text-sepia-100">
              News from Home
            </h1>
            <div className="w-20 h-1 bg-sepia-400 rounded-full mb-6" />
            <p className="text-lg text-sepia-200 leading-relaxed mb-6">
              The persecution and support from the Philippines that drove his urgent mission.
            </p>

            <div className="glass-card rounded-xl p-5 text-sm text-sepia-200 leading-relaxed space-y-3">
              <p>
                While Rizal lived in peaceful London, his family and friends in the Philippines faced persecution.
              </p>
              <p>
                These updates reinforced the urgency of his work—he could not afford distractions.
              </p>
            </div>
          </div>

          {/* Right: News */}
          <div className="lg:col-span-2 space-y-6">
            {/* Bad News */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <h2 className="text-xl font-display font-bold text-sepia-100">Bad News</h2>
              </div>
              <div className="grid gap-3">
                {badNews.map((news: NewsItem) => (
                  <div key={news.id} className="glass-card rounded-xl p-4 border-l-4 border-red-400/50">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-display font-bold text-sepia-100 text-sm">{news.title}</h3>
                      <span className="text-xs text-sepia-300">{news.date}</span>
                    </div>
                    <p className="text-xs text-sepia-200 leading-relaxed mb-2">{news.description}</p>
                    <p className="text-xs text-sepia-300 italic">{news.impact}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Good News */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <h2 className="text-xl font-display font-bold text-sepia-100">Good News</h2>
              </div>
              <div className="grid gap-3">
                {goodNews.map((news: NewsItem) => (
                  <div key={news.id} className="glass-card rounded-xl p-4 border-l-4 border-green-400/50">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-display font-bold text-sepia-100 text-sm">{news.title}</h3>
                      <span className="text-xs text-sepia-300">{news.date}</span>
                    </div>
                    <p className="text-xs text-sepia-200 leading-relaxed mb-2">{news.description}</p>
                    <p className="text-xs text-sepia-300 italic">{news.impact}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Impact */}
            <div className="glass-card rounded-xl p-5">
              <h3 className="font-display font-bold text-sepia-100 mb-3">
                Mental State & Mission
              </h3>
              <p className="text-sm text-sepia-200 leading-relaxed">
                The contrast between peaceful London and the persecution back home created immense psychological pressure. 
                Every moment spent in comfort felt like betrayal. The news reinforced that he could not settle down—
                his people needed him, and personal happiness would have to wait.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}