import { laSolidaridadInfo, articles } from '@/lib/data/la-solidaridad';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Newspaper, Users, BookText, Target } from 'lucide-react';

export default function LaSolidaridadPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-orange-900 via-orange-800 to-neutral-900 text-white py-20">
        <div className="section-container">
          <Link 
            href="/thematic" 
            className="inline-flex items-center text-neutral-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Themes
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <Newspaper className="w-12 h-12 text-orange-400" />
            <h1 className="text-4xl md:text-5xl font-display font-bold">
              La Solidaridad
            </h1>
          </div>
          <div className="accent-line mb-6" />
          <p className="text-xl text-neutral-300 max-w-3xl leading-relaxed">
            The newspaper that became the voice of the Filipino reform movement, 
            with Rizal serving as its first President and a prolific contributor.
          </p>
        </div>
      </section>

      {/* About La Solidaridad */}
      <section className="section-container py-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative aspect-[528/720] rounded-xl overflow-hidden shadow-2xl">
            <Image
              src="/images/artifacts/la-solidaridad-newspaper.jpg"
              alt="La Solidaridad newspaper"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl font-display font-bold text-neutral-900">
              The Voice of Reform
            </h2>
            <div className="accent-line" />
            <div className="space-y-3 text-neutral-700 leading-relaxed">
              <p>
                <strong>Founded:</strong> {laSolidaridadInfo.founded}
                <br />
                <strong>Location:</strong> {laSolidaridadInfo.location}
              </p>
              <p>
                {laSolidaridadInfo.purpose}
              </p>
              <p>
                La Solidaridad was the official newspaper of Filipino ilustrados in Spain who sought 
                representation in the Spanish Cortes Generales. It became the central organ of the 
                Propaganda Movement, advocating for reforms rather than revolution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Rizal's Role */}
      <section className="section-container py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl p-8 shadow-md mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-8 h-8 text-orange-600" />
              <h2 className="text-2xl font-display font-bold text-neutral-900">
                Rizal's Leadership
              </h2>
            </div>
            <div className="space-y-4 text-neutral-700 leading-relaxed">
              <p>
                On December 31, 1888, Rizal was chosen by unanimous vote as <strong>"President Pandangal"</strong> 
                (Honorary President) of the Asociacion La Solidaridad at Barcelona, Spain.
              </p>
              <p>
                Interestingly, the editorship was first offered to Rizal, but he declined. His reason? 
                He was busy in London annotating Antonio de Morga's "Sucesos de las Islas Filipinas" 
                - work he considered more important for proving Filipino civilization to the world.
              </p>
              <p>
                Despite declining the editorship, Rizal became an active contributor to La Solidaridad, 
                writing powerful articles under pseudonyms, most notably <strong>"Dimasalang"</strong> and <strong>"Laong Laan"</strong>.
              </p>
            </div>
          </div>

          <div className="bg-orange-900 text-white rounded-xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-8 h-8 text-orange-300" />
              <h3 className="text-xl font-display font-bold">
                Why He Declined the Editorship
              </h3>
            </div>
            <p className="leading-relaxed">
              Rizal understood that proving Filipino civilization through scholarly work (the Morga annotations) 
              would have more lasting impact than daily journalism. He could contribute articles while pursuing 
              his research, but couldn't lead the newspaper and complete his historic scholarly work simultaneously.
            </p>
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="section-container py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-display font-bold text-neutral-900 mb-4">
            Notable Articles
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Rizal wrote powerful essays that analyzed Filipino character, predicted the future, 
            and defended his people against Spanish prejudices.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {articles.map((article) => (
            <div 
              key={article.id}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start gap-3 mb-3">
                <BookText className="w-6 h-6 text-orange-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-display font-bold text-lg text-neutral-900 mb-1">
                    {article.title}
                  </h3>
                  <div className="flex flex-wrap gap-2 text-sm">
                    <span className="text-neutral-500">{article.date}</span>
                    {article.pseudonym && (
                      <>
                        <span className="text-neutral-300">•</span>
                        <span className="text-primary-600 font-medium">
                          by {article.pseudonym}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <span className="inline-block px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">
                  {article.topic}
                </span>
              </div>

              <p className="text-neutral-700 leading-relaxed text-sm">
                {article.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Significance */}
      <section className="section-container py-12">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-8 border border-orange-200">
          <h2 className="text-2xl font-display font-bold text-neutral-900 mb-6">
            Significance for the Reform Movement
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-neutral-900 mb-2">Platform for Ideas</h3>
              <p className="text-neutral-700 text-sm leading-relaxed">
                La Solidaridad gave Filipino intellectuals a voice in Spain, allowing them to 
                articulate their demands for reforms directly to Spanish audiences and policymakers.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900 mb-2">United Movement</h3>
              <p className="text-neutral-700 text-sm leading-relaxed">
                It brought together ilustrados from across Europe, creating a coordinated propaganda 
                campaign for Philippine representation and rights.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900 mb-2">Intellectual Ammunition</h3>
              <p className="text-neutral-700 text-sm leading-relaxed">
                The articles provided well-reasoned arguments for reform, dismantling Spanish 
                justifications for colonial oppression with logic and evidence.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900 mb-2">Awakening Consciousness</h3>
              <p className="text-neutral-700 text-sm leading-relaxed">
                Though censored in the Philippines, copies reached Filipinos and helped awaken 
                national consciousness about their rights and identity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Context */}
      <section className="section-container py-12">
        <div className="bg-neutral-900 text-white rounded-xl p-8 md:p-12">
          <h2 className="text-3xl font-display font-bold mb-4">
            The Propaganda Movement
          </h2>
          <div className="space-y-4 leading-relaxed">
            <p>
              La Solidaridad was part of the broader Propaganda Movement - a peaceful campaign for 
              reforms led by Filipino intellectuals in Europe from 1880-1895.
            </p>
            <p>
              The movement sought representation in the Spanish Cortes, secularization of parishes, 
              equality before the law, and freedom of speech and assembly. It was reformist, not 
              revolutionary - seeking change within the Spanish colonial system rather than independence.
            </p>
            <p>
              When Spain refused these moderate reforms, the failure of the Propaganda Movement 
              contributed to the rise of the revolutionary Katipunan and the Philippine Revolution of 1896.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
