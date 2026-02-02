import { artworks } from '@/lib/data/artworks';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Palette } from 'lucide-react';

export default function ArtisticWorksPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-pink-900 via-pink-800 to-neutral-900 text-white py-20">
        <div className="section-container">
          <Link 
            href="/thematic" 
            className="inline-flex items-center text-neutral-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Themes
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <Palette className="w-12 h-12 text-pink-400" />
            <h1 className="text-4xl md:text-5xl font-display font-bold">
              Artistic Works
            </h1>
          </div>
          <div className="accent-line mb-6" />
          <p className="text-xl text-neutral-300 max-w-3xl leading-relaxed">
            During his London stay, Rizal created powerful sculptures that expressed his deepest 
            philosophical thoughts about freedom, death, knowledge, and sacrifice.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-container py-12">
        <div className="max-w-4xl mx-auto bg-white rounded-xl p-8 shadow-md">
          <h2 className="text-2xl font-display font-bold text-neutral-900 mb-4">
            Art as Expression of Philosophy
          </h2>
          <p className="text-neutral-700 leading-relaxed mb-4">
            While Rizal is known for his writings, his artistic works during his London stay reveal 
            another dimension of his genius. Working in clay at 37 Chalcot Crescent, with Gertrude 
            Beckett's assistance, he created sculptures that embodied his thoughts about oppression, 
            suffering, and the triumph of enlightenment.
          </p>
          <p className="text-neutral-700 leading-relaxed">
            These works were deeply symbolic, reflecting both the plight of the Filipino people under 
            colonial rule and his own internal struggles between personal desires and national duty.
          </p>
        </div>
      </section>

      {/* Artworks Gallery */}
      <section className="section-container py-12">
        <h2 className="text-3xl font-display font-bold text-neutral-900 mb-8 text-center">
          Gallery of Works
        </h2>
        
        <div className="space-y-16">
          {artworks.map((artwork) => {
            const aspectRatio = artwork.imageDimensions.width / artwork.imageDimensions.height;
            const isVertical = aspectRatio < 0.7;
            const isTall = aspectRatio < 0.5;
            
            return (
              <div 
                key={artwork.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <div className="grid md:grid-cols-5 gap-8 p-8">
                  {/* Image */}
                  <div className={`${isVertical ? 'md:col-span-2' : 'md:col-span-2'}`}>
                    <div 
                      className={`relative ${
                        isTall ? 'aspect-[265/737]' : 
                        isVertical ? 'aspect-[3/4]' : 
                        'aspect-square'
                      } rounded-lg overflow-hidden shadow-md bg-neutral-100`}
                    >
                      <Image
                        src={artwork.image}
                        alt={artwork.title}
                        fill
                        className="object-contain"
                        sizes="(max-width: 768px) 100vw, 40vw"
                      />
                    </div>
                  </div>

                  {/* Details */}
                  <div className="md:col-span-3 space-y-4">
                    <div>
                      <h3 className="text-2xl font-display font-bold text-neutral-900 mb-2">
                        {artwork.title}
                      </h3>
                      <p className="text-primary-600 font-semibold">{artwork.date}</p>
                    </div>

                    <p className="text-neutral-700 leading-relaxed text-lg">
                      {artwork.description}
                    </p>

                    <div className="grid md:grid-cols-2 gap-4 pt-4">
                      <div className="bg-neutral-50 p-4 rounded-lg">
                        <p className="text-sm font-semibold text-neutral-900 mb-1">Location</p>
                        <p className="text-neutral-700">{artwork.location}</p>
                      </div>
                      
                      {artwork.helper && (
                        <div className="bg-neutral-50 p-4 rounded-lg">
                          <p className="text-sm font-semibold text-neutral-900 mb-1">Assistance</p>
                          <p className="text-neutral-700">{artwork.helper}</p>
                        </div>
                      )}
                      
                      <div className="bg-neutral-50 p-4 rounded-lg md:col-span-2">
                        <p className="text-sm font-semibold text-neutral-900 mb-1">What Happened to It</p>
                        <p className="text-neutral-700">{artwork.fate}</p>
                      </div>
                    </div>

                    <div className="bg-primary-50 p-4 rounded-lg border-l-4 border-primary-600">
                      <p className="text-sm font-semibold text-neutral-900 mb-2">Significance</p>
                      <p className="text-neutral-700 leading-relaxed">
                        {artwork.significance}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Gertrude's Role */}
      <section className="section-container py-12">
        <div className="bg-pink-900 text-white rounded-xl p-8 md:p-12">
          <h2 className="text-3xl font-display font-bold mb-6">
            Gertrude's Role in His Art
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4 leading-relaxed">
              <p>
                Gertrude Beckett played a crucial role in Rizal's artistic process. She helped him 
                prepare the clay for sculpting and mixed colors for his paintings, making her not 
                just a romantic interest but also an artistic collaborator.
              </p>
              <p>
                This intimate collaboration deepened their bond, as they spent hours together in the 
                creative process. The sculptures, especially the "Heads of the Three Beckett Sisters," 
                became physical manifestations of his feelings and the bittersweet relationship they shared.
              </p>
            </div>
            <div className="bg-pink-800 rounded-lg p-6">
              <p className="text-pink-100 mb-4">
                Working together on art provided them precious moments of connection, yet the very 
                sculptures Rizal created often symbolized the sacrifice he knew he would have to make.
              </p>
              <Link
                href="/thematic/people/gertrude-beckett"
                className="inline-flex items-center text-pink-300 hover:text-white font-semibold"
              >
                Learn more about Gertrude Beckett →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Symbolism Summary */}
      <section className="section-container py-12">
        <div className="max-w-4xl mx-auto bg-white rounded-xl p-8 shadow-md">
          <h2 className="text-2xl font-display font-bold text-neutral-900 mb-6">
            Recurring Themes in His Art
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-primary-100 flex items-center justify-center">
                <span className="text-2xl">⛓️</span>
              </div>
              <h3 className="font-display font-semibold mb-2">Oppression</h3>
              <p className="text-sm text-neutral-600">
                Chains, binding, and suffering under colonial rule
              </p>
            </div>
            <div className="text-center p-4">
              <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-primary-100 flex items-center justify-center">
                <span className="text-2xl">💀</span>
              </div>
              <h3 className="font-display font-semibold mb-2">Death & Mortality</h3>
              <p className="text-sm text-neutral-600">
                The death of culture and spirit under tyranny
              </p>
            </div>
            <div className="text-center p-4">
              <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-primary-100 flex items-center justify-center">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="font-display font-semibold mb-2">Enlightenment</h3>
              <p className="text-sm text-neutral-600">
                Knowledge and science triumphing over darkness
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
