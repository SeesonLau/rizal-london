import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PersonalLifePage() {
  return (
    <div className="min-h-screen flex items-center">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Header & Context */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <Link 
                href="/thematic" 
                className="inline-flex items-center text-sepia-200 hover:text-sepia-100 mb-6 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Themes
              </Link>
              
              <h1 className="text-4xl font-display font-bold mb-4 text-sepia-100">
                Personal Life
              </h1>
              <div className="w-20 h-1 bg-sepia-400 rounded-full mb-6" />
              <p className="text-lg text-sepia-200 leading-relaxed mb-6">
                Daily life at Chalcot Crescent and the romance he had to leave behind.
              </p>
            </div>

            <div className="glass-card rounded-xl p-5">
              <div className="relative h-40 rounded-lg overflow-hidden mb-4">
                <Image
                  src="/images/locations/chalcot-crescent.jpg"
                  alt="37 Chalcot Crescent"
                  fill
                  className="object-cover"
                  sizes="250px"
                  style={{ filter: 'sepia(0.1)' }}
                />
              </div>
              <h2 className="font-display font-bold text-sepia-100 mb-2 text-sm">
                37 Chalcot Crescent
              </h2>
              <p className="text-xs text-sepia-200 leading-relaxed">
                Boarding house with the Beckett family in Primrose Hill. Moved in May 31, 1888.
              </p>
            </div>

            <div className="glass-card rounded-xl p-5 text-xs text-sepia-200 space-y-2">
              <p className="font-semibold text-sepia-100 mb-2">Daily Activities:</p>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-sepia-400 mt-1.5 flex-shrink-0" />
                <p>Cricket with Dr. Rost's sons</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-sepia-400 mt-1.5 flex-shrink-0" />
                <p>Boxing practice</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-sepia-400 mt-1.5 flex-shrink-0" />
                <p>Sunday walks at Primrose Hill</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-sepia-400 mt-1.5 flex-shrink-0" />
                <p>Painting & sculpting</p>
              </div>
            </div>
          </div>

          {/* Right: Gertrude & Timeline */}
          <div className="lg:col-span-2 space-y-6">
            {/* Gertrude */}
            <div className="glass-card rounded-xl p-6">
              <h2 className="text-2xl font-display font-bold text-sepia-100 mb-4">
                Gertrude: A Love That Could Not Be
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="relative aspect-square rounded-lg overflow-hidden">
                  <Image
                    src="/images/people/gertrude-beckett.jpg"
                    alt="Gertrude Beckett"
                    fill
                    className="object-cover object-top"
                    sizes="200px"
                    style={{ filter: 'sepia(0.2)' }}
                  />
                </div>
                <div className="md:col-span-2 space-y-3 text-sepia-200 leading-relaxed text-sm">
                  <p>
                    Gertrude Beckett, the eldest daughter, fell deeply in love with Rizal. They worked 
                    together—she helped mix colors and prepare clay for his sculptures.
                  </p>
                  <p>
                    Nicknames: She called him <strong className="text-sepia-100">"Pettie"</strong>, 
                    he called her <strong className="text-sepia-100">"Gettie"</strong> or <strong className="text-sepia-100">"Tottie"</strong>.
                  </p>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="glass-card rounded-xl p-6">
              <h3 className="font-display font-semibold text-sepia-100 mb-4">
                Romance Timeline
              </h3>
              <div className="grid md:grid-cols-2 gap-3 text-xs">
                <div className="glass-card-light p-3 rounded-lg">
                  <p className="font-bold text-sepia-400 mb-1">May 1888</p>
                  <p className="text-sepia-200">Rizal moves in, meets Gertrude</p>
                </div>
                <div className="glass-card-light p-3 rounded-lg">
                  <p className="font-bold text-sepia-400 mb-1">Jun-Dec 1888</p>
                  <p className="text-sepia-200">Friendship deepens</p>
                </div>
                <div className="glass-card-light p-3 rounded-lg">
                  <p className="font-bold text-sepia-400 mb-1">Christmas 1888</p>
                  <p className="text-sepia-200">Celebrates together, bonds strengthen</p>
                </div>
                <div className="glass-card-light p-3 rounded-lg">
                  <p className="font-bold text-sepia-400 mb-1">Mar 19, 1889</p>
                  <p className="text-sepia-200">Departs to help her forget</p>
                </div>
              </div>
            </div>

            {/* The Sacrifice */}
            <div className="glass-card rounded-xl p-6">
              <h3 className="font-display font-bold text-sepia-100 mb-3">
                The Sacrifice
              </h3>
              <p className="text-sm text-sepia-200 leading-relaxed mb-3">
                Rizal faced an agonizing dilemma. He cared deeply for Gertrude, and she loved him. 
                But settling in comfortable domestic life would mean abandoning his mission for the Philippines.
              </p>
              <div className="glass-card-light p-4 rounded-lg italic">
                <p className="text-sm text-sepia-100">
                  As a farewell gift, he created the composite wood carving of the three Beckett sisters—
                  embodying both his affection and his need to say goodbye.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}