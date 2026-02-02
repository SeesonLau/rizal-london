import { timelineEvents } from '@/lib/data/timeline-events';
import TimelineEventCard from '@/components/timeline/TimelineEvent';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ChronologicalPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white py-20">
        <div className="section-container">
          <Link 
            href="/" 
            className="inline-flex items-center text-neutral-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
            Chronological Timeline
          </h1>
          <div className="accent-line mb-6" />
          <p className="text-xl text-neutral-300 max-w-3xl leading-relaxed">
            Follow Rizal's journey through London from his arrival in May 1888 to his departure 
            in March 1889. Each event links to thematic sections for deeper exploration.
          </p>
          
          <div className="mt-8 flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-400" />
              <span className="text-neutral-300">Arrival/Departure</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-purple-400" />
              <span className="text-neutral-300">People</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <span className="text-neutral-300">Research</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-pink-400" />
              <span className="text-neutral-300">Art</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-400" />
              <span className="text-neutral-300">Politics</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="text-neutral-300">Personal</span>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-container py-16">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-0">
            {timelineEvents.map((event, index) => (
              <TimelineEventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-container py-16">
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-display font-bold mb-4">
            Explore Deeper
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Discover the thematic sections to understand the different aspects of 
            Rizal's London experience in greater detail.
          </p>
          <Link
            href="/thematic"
            className="inline-flex items-center px-8 py-4 bg-white text-primary-600 font-semibold rounded-lg hover:bg-neutral-100 transition-colors"
          >
            View Thematic Sections
          </Link>
        </div>
      </section>
    </div>
  );
}
