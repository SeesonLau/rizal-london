import { annotations } from '@/lib/data/annotations';
import AnnotationComparison from '@/components/morga/AnnotationComparison';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Building2, Calendar, Target } from 'lucide-react';

export default function MorgaAnnotationsPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-green-900 via-green-800 to-neutral-900 text-white py-20">
        <div className="section-container">
          <Link 
            href="/thematic" 
            className="inline-flex items-center text-neutral-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Themes
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <BookOpen className="w-12 h-12 text-green-400" />
            <h1 className="text-4xl md:text-5xl font-display font-bold">
              Morga Annotations & British Museum
            </h1>
          </div>
          <div className="accent-line mb-6" />
          <p className="text-xl text-neutral-300 max-w-3xl leading-relaxed">
            Rizal's most important scholarly work in London: annotating Antonio de Morga's 
            "Sucesos de las Islas Filipinas" to prove that Filipinos had a rich civilization 
            before Spanish colonization.
          </p>
        </div>
      </section>

      {/* British Museum Section */}
      <section className="section-container py-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Building2 className="w-8 h-8 text-green-600" />
              <h2 className="text-3xl font-display font-bold text-neutral-900">
                The British Museum
              </h2>
            </div>
            <div className="space-y-4 text-neutral-700 leading-relaxed">
              <p>
                On August 16, 1888, Rizal registered as a reader at the British Museum Reading Room. 
                This grand circular library became his daily workplace for months.
              </p>
              <p>
                The British Museum housed a rare first edition of Antonio de Morga's "Sucesos de las 
                Islas Filipinas" (1609), a historical account of the Philippines by a Spanish colonial 
                official. This book would become the foundation of Rizal's greatest scholarly achievement.
              </p>
              <p>
                Recommended by Dr. Reinhold Rost, Rizal gained access to this treasure trove of 
                historical documents, allowing him to conduct research that would have been impossible 
                in Spanish-controlled Philippines.
              </p>
            </div>
          </div>
          <div className="relative aspect-[9/8] rounded-xl overflow-hidden shadow-2xl">
            <Image
              src="/images/locations/british-museum-reading-room.jpg"
              alt="British Museum Reading Room"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* About Morga's Book */}
      <section className="section-container py-12">
        <div className="bg-white rounded-xl p-8 shadow-md">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="relative aspect-[375/550] rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/artifacts/sucesos-cover.jpg"
                alt="Sucesos de las Islas Filipinas cover"
                fill
                className="object-cover"
                sizes="300px"
              />
            </div>
            <div className="md:col-span-2 space-y-4">
              <h2 className="text-3xl font-display font-bold text-neutral-900">
                Sucesos de las Islas Filipinas
              </h2>
              <div className="accent-line" />
              <div className="space-y-4 text-neutral-700 leading-relaxed">
                <p>
                  <strong>Author:</strong> Antonio de Morga, Spanish colonial official
                  <br />
                  <strong>Published:</strong> Mexico, 1609
                  <br />
                  <strong>Content:</strong> Historical account of the Spanish colonization of the Philippines
                </p>
                <p>
                  Despite being written by a Spanish colonizer, Morga's account was relatively more 
                  objective than later friar-written histories. It contained valuable information about 
                  pre-colonial Filipino society, though filtered through Spanish colonial perspectives.
                </p>
                <p>
                  Rizal saw the opportunity: by annotating Morga's text, he could use a Spanish source 
                  to prove that Filipinos had advanced civilization, sophisticated trade networks, their 
                  own writing system, and organized government before Spanish arrival.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Purpose Section */}
      <section className="section-container py-12">
        <div className="bg-primary-900 text-white rounded-xl p-8 md:p-12">
          <div className="flex items-center gap-3 mb-6">
            <Target className="w-8 h-8 text-primary-300" />
            <h2 className="text-3xl font-display font-bold">
              Purpose of the Annotations
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-lg leading-relaxed mb-4">
                Rizal's goal was revolutionary: to prove that Filipinos had a rich civilization 
                before Spanish colonization. This would counter the Spanish narrative that they 
                brought civilization to "savage" islands.
              </p>
              <div className="bg-primary-800 rounded-lg p-6 italic">
                <p className="text-primary-100">
                  "To present a new edition to the public, above all the Filipino public...I do this 
                  solely for my country, because this work will bring me neither honor nor money."
                </p>
                <p className="text-primary-300 text-sm mt-2">- Dr. Jose Rizal</p>
              </div>
            </div>
            <div className="relative aspect-square rounded-lg overflow-hidden">
              <Image
                src="/images/historical/filipinos-precolonial.jpg"
                alt="Filipinos before Spanish colonization"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Annotation Comparison */}
      <section className="section-container py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-display font-bold text-neutral-900 mb-4">
            Annotation Examples
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Compare Morga's original text with Rizal's corrections and rebuttals. 
            Select different topics to see how Rizal systematically dismantled Spanish biases.
          </p>
        </div>
        <AnnotationComparison annotations={annotations} />
      </section>

      {/* Research Timeline */}
      <section className="section-container py-12">
        <h2 className="text-3xl font-display font-bold text-neutral-900 mb-8 text-center">
          Research Timeline
        </h2>
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex gap-4 items-start bg-white p-6 rounded-xl shadow-md">
            <Calendar className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
            <div>
              <p className="font-bold text-neutral-900 mb-1">August 16, 1888</p>
              <p className="text-neutral-700">Registered as reader at the British Museum</p>
            </div>
          </div>
          <div className="flex gap-4 items-start bg-white p-6 rounded-xl shadow-md">
            <Calendar className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
            <div>
              <p className="font-bold text-neutral-900 mb-1">August - February 1889</p>
              <p className="text-neutral-700">
                Copied the entire book by hand and wrote extensive annotations correcting Spanish biases
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start bg-white p-6 rounded-xl shadow-md">
            <Calendar className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
            <div>
              <p className="font-bold text-neutral-900 mb-1">September 1888</p>
              <p className="text-neutral-700">
                Made research trips to Paris (Bibliothèque Nationale) for additional sources
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start bg-white p-6 rounded-xl shadow-md">
            <Calendar className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
            <div>
              <p className="font-bold text-neutral-900 mb-1">1890</p>
              <p className="text-neutral-700">
                Published by Garnier Hermanos in Paris with introduction by Dr. Ferdinand Blumentritt
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start bg-white p-6 rounded-xl shadow-md">
            <Calendar className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
            <div>
              <p className="font-bold text-neutral-900 mb-1">1891</p>
              <p className="text-neutral-700">
                Banned in Philippines by Spanish authorities; shipments confiscated and burned
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
