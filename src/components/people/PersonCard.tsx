'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Person } from '@/lib/types';
import { ArrowRight } from 'lucide-react';

interface PersonCardProps {
  person: Person;
}

const PersonCard: React.FC<PersonCardProps> = ({ person }) => {
  // Calculate aspect ratio and determine orientation
  const aspectRatio = person.imageDimensions.width / person.imageDimensions.height;
  const isPortrait = aspectRatio < 1;
  const imageHeight = isPortrait ? 'h-80' : 'h-64';

  return (
    <Link
      href={`/thematic/people/${person.id}`}
      className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden hover:-translate-y-1"
    >
      <div className={`relative ${imageHeight} bg-neutral-200 overflow-hidden`}>
        <Image
          src={person.image}
          alt={person.name}
          fill
          className="object-cover object-top group-hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/20 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="font-display font-bold text-xl text-white mb-1">
            {person.name}
          </h3>
          {person.nickname && (
            <p className="text-sm text-neutral-300 italic">
              "{person.nickname}"
            </p>
          )}
        </div>
      </div>

      <div className="p-5">
        <p className="text-sm font-semibold text-primary-600 mb-2">
          {person.role}
        </p>
        <p className="text-neutral-700 text-sm leading-relaxed line-clamp-3 mb-4">
          {person.significance}
        </p>
        <div className="flex items-center text-primary-600 font-medium text-sm group-hover:text-primary-700">
          Learn More
          <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
};

export default PersonCard;
