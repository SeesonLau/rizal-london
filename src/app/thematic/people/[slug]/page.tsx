import { people, getConnectedPeople } from '@/lib/data/people';
import { timelineEvents } from '@/lib/data/timeline-events';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Calendar, MapPin, Heart, Star } from 'lucide-react';
import { notFound } from 'next/navigation';
import { formatDate } from '@/lib/utils/date-formatting';

export function generateStaticParams() {
  return people.map((person) => ({
    slug: person.id,
  }));
}

export default function PersonDetailPage({ params }: { params: { slug: string } }) {
  const person = people.find(p => p.id === params.slug);
  
  if (!person) {
    notFound();
  }

  const relatedEvents = timelineEvents.filter(event => 
    person.relatedEvents.includes(event.id)
  );

  const connectedPeople = getConnectedPeople(person.id);

  // Calculate image dimensions for proper aspect ratio
  const aspectRatio = person.imageDimensions.width / person.imageDimensions.height;
  const isPortrait = aspectRatio < 1;

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header with Image */}
      <section className="bg-gradient-to-br from-purple-900 via-purple-800 to-neutral-900 text-white py-12">
        <div className="section-container">
          <Link 
            href="/thematic/people" 
            className="inline-flex items-center text-neutral-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to People
          </Link>

          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="md:col-span-1">
              <div className={`relative ${isPortrait ? 'aspect-[3/4]' : 'aspect-square'} rounded-xl overflow-hidden shadow-2xl`}>
                <Image
                  src={person.image}
                  alt={person.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  priority
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-2">
                {person.name}
              </h1>
              {person.nickname && (
                <p className="text-xl text-purple-300 italic mb-4">
                  "{person.nickname}"
                </p>
              )}
              <div className="accent-line mb-6" />
              <p className="text-xl font-semibold text-purple-300 mb-4">
                {person.role}
              </p>
              <div className="flex flex-col gap-3 text-neutral-200">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-purple-400" />
                  <div>
                    <p className="font-semibold">First Met</p>
                    <p className="text-neutral-300">{person.met}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Heart className="w-5 h-5 mt-1 flex-shrink-0 text-purple-400" />
                  <div>
                    <p className="font-semibold">Relationship</p>
                    <p className="text-neutral-300">{person.relationship}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-container py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Significance */}
          <div className="bg-white rounded-xl p-8 shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <Star className="w-6 h-6 text-primary-600" />
              <h2 className="text-2xl font-display font-bold text-neutral-900">
                Significance
              </h2>
            </div>
            <p className="text-neutral-700 leading-relaxed text-lg">
              {person.significance}
            </p>
          </div>

          {/* Background */}
          {person.background && (
            <div className="bg-white rounded-xl p-8 shadow-md">
              <h2 className="text-2xl font-display font-bold text-neutral-900 mb-4">
                Background
              </h2>
              <p className="text-neutral-700 leading-relaxed">
                {person.background}
              </p>
            </div>
          )}

          {/* Related Timeline Events */}
          {relatedEvents.length > 0 && (
            <div className="bg-white rounded-xl p-8 shadow-md">
              <h2 className="text-2xl font-display font-bold text-neutral-900 mb-6">
                Related Timeline Events
              </h2>
              <div className="space-y-4">
                {relatedEvents.map((event) => (
                  <Link
                    key={event.id}
                    href="/chronological"
                    className="block p-4 rounded-lg bg-neutral-50 hover:bg-neutral-100 transition-colors border border-neutral-200"
                  >
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-primary-600 mt-1 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm text-neutral-500 mb-1">
                          {formatDate(event.date)}
                        </p>
                        <p className="font-semibold text-neutral-900 mb-1">
                          {event.title}
                        </p>
                        <p className="text-sm text-neutral-600">
                          {event.description}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Connected People */}
          {connectedPeople.length > 0 && (
            <div className="bg-white rounded-xl p-8 shadow-md">
              <h2 className="text-2xl font-display font-bold text-neutral-900 mb-6">
                Connections
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {connectedPeople.map((connected) => (
                  <Link
                    key={connected.id}
                    href={`/thematic/people/${connected.id}`}
                    className="flex items-center gap-4 p-4 rounded-lg bg-neutral-50 hover:bg-neutral-100 transition-colors border border-neutral-200"
                  >
                    <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0 bg-neutral-200">
                      <Image
                        src={connected.image}
                        alt={connected.name}
                        fill
                        className="object-cover object-top"
                        sizes="64px"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-neutral-900">
                        {connected.name}
                      </p>
                      <p className="text-sm text-neutral-600">
                        {connected.role}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
