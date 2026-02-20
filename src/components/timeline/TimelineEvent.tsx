'use client';

import Image from 'next/image';
import Link from 'next/link';
import { TimelineEvent } from '@/lib/types';
import { formatDate } from '@/lib/utils/date-formatting';
import { Calendar, MapPin, Users, BookOpen, Palette, Newspaper, Home, Plane } from 'lucide-react';

interface TimelineEventCardProps {
  event: TimelineEvent;
}

const categoryIcons = {
  arrival: Plane,
  people: Users,
  research: BookOpen,
  art: Palette,
  politics: Newspaper,
  personal: Home,
  departure: Plane,
};

const categoryColors = {
  arrival: 'bg-blue-100 text-blue-600 border-blue-200',
  people: 'bg-purple-100 text-purple-600 border-purple-200',
  research: 'bg-green-100 text-green-600 border-green-200',
  art: 'bg-pink-100 text-pink-600 border-pink-200',
  politics: 'bg-orange-100 text-orange-600 border-orange-200',
  personal: 'bg-amber-100 text-amber-600 border-amber-200',
  departure: 'bg-red-100 text-red-600 border-red-200',
};

const TimelineEventCard: React.FC<TimelineEventCardProps> = ({ event }) => {
  const Icon = categoryIcons[event.category];
  const colorClass = categoryColors[event.category];

  return (
    <div className="flex gap-6 group">
      {/* Date Marker */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${colorClass} relative z-10 group-hover:scale-110 transition-transform`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="w-0.5 h-full bg-sepia-300 -mt-2" />
      </div>

      {/* Event Content */}
      <div className="flex-1 pb-12">
        <div className="bg-sepia-100 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden hover:-translate-y-1 border-2 border-sepia-300">
          {event.image && (
            <div className="relative w-full aspect-square bg-brown-200 overflow-hidden">
              <Image
                src={event.image}
                alt={event.title}
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ filter: 'sepia(0.1)' }}
              />
            </div>
          )}
          
          <div className="p-6">
            <div className="flex items-center gap-2 text-sm text-brown-600 mb-2">
              <Calendar className="w-4 h-4" />
              <time dateTime={event.date} className="font-semibold">{formatDate(event.date)}</time>
            </div>

            <h3 className="font-display font-bold text-2xl text-brown-900 mb-3">
              {event.title}
            </h3>

            <p className="text-brown-700 leading-relaxed mb-4">
              {event.description}
            </p>

            {event.links && event.links.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {event.links.map((link, index) => (
                  <Link
                    key={index}
                    href={link.href}
                    className="inline-flex items-center text-sm font-medium text-sepia-700 hover:text-sepia-900 hover:underline"
                  >
                    {link.text}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimelineEventCard;