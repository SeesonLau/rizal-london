import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Home, Heart, Calendar, Activity } from 'lucide-react';

export default function PersonalLifePage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-amber-900 via-amber-800 to-neutral-900 text-white py-20">
        <div className="section-container">
          <Link 
            href="/thematic" 
            className="inline-flex items-center text-neutral-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Themes
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <Home className="w-12 h-12 text-amber-400" />
            <h1 className="text-4xl md:text-5xl font-display font-bold">
              Personal Life
            </h1>
          </div>
          <div className="accent-line mb-6" />
          <p className="text-xl text-neutral-300 max-w-3xl leading-relaxed">
            Beyond his scholarly and political work, Rizal lived a rich personal life at 
            37 Chalcot Crescent, forming deep bonds with the Beckett family and facing 
            the difficult choice between love and duty.
          </p>
        </div>
      </section>

      {/* 37 Chalcot Crescent */}
      <section className="section-container py-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative aspect-[735/491] rounded-xl overflow-hidden shadow-2xl">
            <Image
              src="/images/locations/chalcot-crescent.jpg"
              alt="37 Chalcot Crescent"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl font-display font-bold text-neutral-900">
              37 Chalcot Crescent, Primrose Hill
            </h2>
            <div className="accent-line" />
            <div className="space-y-3 text-neutral-700 leading-relaxed">
              <p>
                By the end of May 1888, Rizal found permanent boarding at this address in Primrose Hill, 
                a peaceful residential area of London. The house was owned by the Beckett family, and 
                Rizal rented a room there for the duration of his stay.
              </p>
              <p>
                Today, a blue plaque marks the building, commemorating Rizal's residence there. 
                The location was ideal - close enough to walk to the British Museum for his daily research, 
                yet in a quiet neighborhood perfect for writing and artistic work.
              </p>
              <p>
                This house became more than just lodging; it became a home where Rizal experienced 
                warmth, companionship, and ultimately, one of his life's greatest personal sacrifices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Beckett Family */}
      <section className="section-container py-12">
        <div className="max-w-4xl mx-auto bg-white rounded-xl p-8 shadow-md">
          <h2 className="text-2xl font-display font-bold text-neutral-900 mb-6">
            The Beckett Family
          </h2>
          <div className="space-y-4 text-neutral-700 leading-relaxed">
            <p>
              The Beckett family warmly welcomed Rizal into their home. They were a respectable British 
              family who showed genuine kindness to their Filipino lodger, treating him not just as a 
              tenant but as part of their household.
            </p>
            <p>
              The family included Mrs. Beckett and her daughters, including Gertrude, the eldest. 
              They celebrated holidays together, shared meals, and the daughters helped Rizal with his 
              artistic pursuits. This domestic warmth was a comfort to Rizal, far from his own family 
              in the Philippines.
            </p>
            <p>
              The Becketts represented the best of British hospitality and intellectual openness, 
              providing Rizal not just with a place to stay, but with emotional support and friendship 
              during a crucial period of his life.
            </p>
          </div>
        </div>
      </section>

      {/* Gertrude Romance */}
      <section className="section-container py-12">
        <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-8 border border-rose-200">
          <div className="flex items-center gap-3 mb-6">
            <Heart className="w-8 h-8 text-rose-600" />
            <h2 className="text-3xl font-display font-bold text-neutral-900">
              Gertrude: A Love That Could Not Be
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-start mb-8">
            <div className="relative aspect-square rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/people/gertrude-beckett.jpg"
                alt="Gertrude Beckett"
                fill
                className="object-cover object-top"
                sizes="300px"
              />
            </div>
            <div className="md:col-span-2 space-y-4 text-neutral-700 leading-relaxed">
              <p>
                Gertrude Beckett, the eldest daughter, fell deeply in love with Rizal. Their relationship 
                developed naturally as they spent time together - she helped him mix colors for painting 
                and prepared clay for his sculptures.
              </p>
              <p>
                They had endearing nicknames for each other: she called him <strong>"Pettie"</strong> and 
                he called her <strong>"Gettie"</strong> or sometimes <strong>"Tottie"</strong>. 
                She gave him special attention during family events and their bond grew deeper with each passing day.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 space-y-4 text-neutral-700">
            <h3 className="font-display font-semibold text-xl text-neutral-900">
              The Romance Timeline
            </h3>
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-rose-400 mt-2 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-neutral-900">Late May 1888</p>
                  <p className="text-sm">Rizal moves into Chalcot Crescent, meets Gertrude</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-rose-400 mt-2 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-neutral-900">June - December 1888</p>
                  <p className="text-sm">Friendship deepens through artistic collaboration and daily interaction</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-rose-400 mt-2 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-neutral-900">Christmas 1888</p>
                  <p className="text-sm">Celebrates together with family, bonds strengthen</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-rose-400 mt-2 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-neutral-900">January - February 1889</p>
                  <p className="text-sm">Romance reaches "point of no return" - Rizal realizes he must choose</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-rose-400 mt-2 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-neutral-900">March 19, 1889</p>
                  <p className="text-sm">Rizal suddenly departs for Paris, partly to help Gertrude forget him</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Dilemma */}
      <section className="section-container py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-neutral-900 text-white rounded-xl p-8 md:p-12">
            <h2 className="text-3xl font-display font-bold mb-6">
              The Sacrifice
            </h2>
            <div className="space-y-4 leading-relaxed">
              <p>
                Rizal faced an agonizing dilemma. He cared deeply for Gertrude, and she loved him. 
                But he realized he could not marry her. Why?
              </p>
              <div className="bg-neutral-800 rounded-lg p-6 my-6">
                <p className="text-lg italic">
                  He had a mission to fulfill for the Philippines. His country needed him, 
                  and settling down in comfortable domestic life in England would mean abandoning 
                  that mission.
                </p>
              </div>
              <p>
                As a farewell gift, he created the composite wood carving of the three Beckett sisters' 
                heads - a beautiful memento that embodied both his affection for the family and his 
                need to say goodbye.
              </p>
              <p>
                His sudden departure to Paris on March 19, 1889 was partly to help Gertrude forget him. 
                It was an act of love - releasing her from a relationship that could not have a future, 
                no matter how much they cared for each other.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Activities */}
      <section className="section-container py-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Activity className="w-8 h-8 text-amber-600" />
            <h2 className="text-3xl font-display font-bold text-neutral-900">
              Daily Life in London
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="font-display font-semibold text-lg text-neutral-900 mb-3">
                Language Practice
              </h3>
              <p className="text-neutral-700 text-sm leading-relaxed">
                Improved his English significantly through conversations with British intellectuals 
                and daily immersion in London life.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="font-display font-semibold text-lg text-neutral-900 mb-3">
                Physical Activities
              </h3>
              <p className="text-neutral-700 text-sm leading-relaxed">
                Played cricket with Dr. Rost's sons, practiced boxing, and took Sunday walks 
                through Primrose Hill enjoying the English countryside.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="font-display font-semibold text-lg text-neutral-900 mb-3">
                Artistic Pursuits
              </h3>
              <p className="text-neutral-700 text-sm leading-relaxed">
                Painted and sculpted regularly, with Gertrude mixing colors and preparing clay. 
                Read extensively from the Becketts' library.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="font-display font-semibold text-lg text-neutral-900 mb-3">
                Social Gatherings
              </h3>
              <p className="text-neutral-700 text-sm leading-relaxed">
                Sunday afternoon tea at Dr. Rost's residence, family dinners at Chalcot Crescent, 
                and discussions with fellow scholars.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Christmas Celebration */}
      <section className="section-container py-12">
        <div className="bg-gradient-to-br from-green-50 to-red-50 rounded-xl p-8 border border-green-200">
          <div className="flex items-center gap-3 mb-6">
            <Calendar className="w-8 h-8 text-green-700" />
            <h2 className="text-2xl font-display font-bold text-neutral-900">
              Christmas 1888
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3 text-neutral-700">
              <p className="leading-relaxed">
                Rizal returned to London on December 24, 1888 from his Madrid-Barcelona trip 
                just in time for Christmas. He spent the holiday with the Beckett family, 
                experiencing a traditional English Christmas.
              </p>
              <p className="leading-relaxed">
                The celebration deepened his bond with the family and particularly with Gertrude. 
                It was during this festive season that their relationship grew even closer.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6">
              <h3 className="font-semibold text-neutral-900 mb-3">Gifts Exchanged</h3>
              <div className="space-y-2 text-sm">
                <div className="flex gap-2">
                  <span className="text-green-600">→</span>
                  <p className="text-neutral-700">Bust of Julius Caesar to Dr. Blumentritt</p>
                </div>
                <div className="flex gap-2">
                  <span className="text-green-600">→</span>
                  <p className="text-neutral-700">Bust of Emperor Augustus to Dr. Czepelak</p>
                </div>
                <div className="flex gap-2">
                  <span className="text-red-600">←</span>
                  <p className="text-neutral-700">"The Life and Adventures of Valentine Vox" from Mrs. Beckett</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
