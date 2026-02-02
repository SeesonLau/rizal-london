'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, MapPin } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center grain-overlay bg-brown-950 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/locations/london-skyline-1888.jpg"
          alt="Victorian London Skyline"
          fill
          className="object-cover opacity-20 sepia"
          priority
          style={{ filter: 'sepia(0.5)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brown-950 via-brown-950/95 to-brown-950/80" />
      </div>

      {/* Content */}
      <div className="section-container relative z-10">
        <div className="max-w-4xl">
          {/* Subtitle */}
          <div className="flex items-center space-x-3 mb-6 animate-fade-in">
            <div className="h-px w-12 bg-sepia-500" />
            <p className="text-sepia-400 uppercase tracking-widest text-sm font-medium">
              May 1888 - March 1889
            </p>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-sepia-50 mb-6 leading-tight animate-fade-up">
            Rizal in <span className="text-sepia-400">London</span>
          </h1>

          {/* Description */}
          <p className="text-xl md:text-2xl text-sepia-200 mb-4 max-w-2xl leading-relaxed animate-fade-up delay-200">
            10 months that shaped a nation
          </p>

          <p className="text-lg text-sepia-300 mb-12 max-w-2xl leading-relaxed animate-fade-up delay-300">
            Explore Dr. Jose Rizal's transformative stay in London, where he researched
            at the British Museum, wrote for La Solidaridad, created masterful sculptures,
            and prepared the foundations for Philippine independence.
          </p>

          {/* Quick Facts */}
          <div className="flex flex-wrap gap-6 mb-12 animate-fade-up delay-400">
            <div className="flex items-center space-x-2 text-sepia-200">
              <Clock className="w-5 h-5 text-sepia-400" />
              <span className="text-sm font-medium">10 Months</span>
            </div>
            <div className="flex items-center space-x-2 text-sepia-200">
              <MapPin className="w-5 h-5 text-sepia-400" />
              <span className="text-sm font-medium">37 Chalcot Crescent</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up delay-500">
            <Link
              href="/chronological"
              className="group inline-flex items-center justify-center px-8 py-4 bg-sepia-600 hover:bg-sepia-700 text-white font-semibold rounded-lg transition-all hover:scale-105 hover:shadow-xl hover:shadow-sepia-600/30 border-2 border-sepia-500"
            >
              View Timeline
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/thematic"
              className="group inline-flex items-center justify-center px-8 py-4 bg-brown-900 hover:bg-brown-800 text-sepia-100 font-semibold rounded-lg border-2 border-sepia-700 transition-all hover:scale-105"
            >
              Explore Themes
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative element */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-sepia-50 to-transparent z-10" />
    </section>
  );
};

export default Hero;