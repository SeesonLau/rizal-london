import { timelineEvents } from '@/lib/data/timeline-events';
import TimelineEventCard from '@/components/timeline/TimelineEvent';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ChronologicalPage() {
  return (
    <div className="min-h-screen bg-sepia-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-brown-950 via-brown-900 to-brown-950 text-white py-20">
        <div className="section-container">
          <Link 
            href="/" 
            className="inline-flex items-center text-sepia-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
            Chronological Timeline
          </h1>
          <div className="accent-line mb-6" />
          <p className="text-xl text-sepia-200 max-w-3xl leading-relaxed">
            Follow Rizal's journey through London from his arrival in May 1888 to his departure 
            in March 1889. Each event links to thematic sections for deeper exploration.
          </p>
          
          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-400" />
              <span className="text-sepia-200">Arrival/Departure</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-purple-400" />
              <span className="text-sepia-200">People</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <span className="text-sepia-200">Research</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-pink-400" />
              <span className="text-sepia-200">Art</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-400" />
              <span className="text-sepia-200">Politics</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="text-sepia-200">Personal</span>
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
    </div>
  );
}