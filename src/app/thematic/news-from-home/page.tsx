import { newsItems, getBadNews, getGoodNews } from '@/lib/data/news';
import Link from 'next/link';
import { ArrowLeft, Globe, AlertTriangle, Heart } from 'lucide-react';

export default function NewsFromHomePage() {
  const badNews = getBadNews();
  const goodNews = getGoodNews();

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-neutral-900 text-white py-20">
        <div className="section-container">
          <Link 
            href="/thematic" 
            className="inline-flex items-center text-neutral-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Themes
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <Globe className="w-12 h-12 text-blue-400" />
            <h1 className="text-4xl md:text-5xl font-display font-bold">
              News from Home
            </h1>
          </div>
          <div className="accent-line mb-6" />
          <p className="text-xl text-neutral-300 max-w-3xl leading-relaxed">
            While Rizal worked peacefully in London, news from the Philippines reminded him 
            constantly of the persecution his people faced and the urgent need for his mission.
          </p>
        </div>
      </section>

      {/* Context */}
      <section className="section-container py-12">
        <div className="max-w-4xl mx-auto bg-white rounded-xl p-8 shadow-md">
          <h2 className="text-2xl font-display font-bold text-neutral-900 mb-4">
            The Contrast of Two Worlds
          </h2>
          <p className="text-neutral-700 leading-relaxed mb-4">
            Rizal's experience in London was marked by a stark contrast. In England, he enjoyed 
            intellectual freedom, warm friendships, and the ability to pursue his research without 
            fear. He could write, create art, and speak his mind.
          </p>
          <p className="text-neutral-700 leading-relaxed mb-4">
            But news from the Philippines constantly reminded him of the reality back home: persecution 
            of reformists, arrests of friends, exile of family members, and violent suppression of any 
            calls for change.
          </p>
          <p className="text-neutral-700 leading-relaxed">
            This contrast made his work in London feel both more important and more urgent. Every piece 
            of bad news reinforced why he had to sacrifice personal happiness and continue his mission.
          </p>
        </div>
      </section>

      {/* Bad News Section */}
      <section className="section-container py-12">
        <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-8 border-2 border-red-200">
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle className="w-10 h-10 text-red-600" />
            <h2 className="text-3xl font-display font-bold text-neutral-900">
              Persecution and Oppression
            </h2>
          </div>
          <p className="text-neutral-700 mb-8 leading-relaxed">
            Throughout his London stay, Rizal received disturbing reports of increasing repression 
            in the Philippines. Each piece of bad news made his mission more personal and urgent.
          </p>

          <div className="space-y-6">
            {badNews.map((news) => (
              <div 
                key={news.id}
                className="bg-white rounded-xl p-6 shadow-md border-l-4 border-red-500"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-16 h-16 rounded-lg bg-red-100 flex items-center justify-center">
                    <AlertTriangle className="w-8 h-8 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-display font-bold text-xl text-neutral-900">
                        {news.title}
                      </h3>
                      <span className="text-sm text-neutral-500">{news.date}</span>
                    </div>
                    <p className="text-neutral-700 leading-relaxed mb-4">
                      {news.description}
                    </p>
                    <div className="bg-red-50 rounded-lg p-4 border border-red-100">
                      <p className="text-sm font-semibold text-neutral-900 mb-1">
                        Impact on Rizal:
                      </p>
                      <p className="text-sm text-neutral-700 leading-relaxed">
                        {news.impact}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Good News Section */}
      <section className="section-container py-12">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8 border-2 border-green-200">
          <div className="flex items-center gap-3 mb-6">
            <Heart className="w-10 h-10 text-green-600" />
            <h2 className="text-3xl font-display font-bold text-neutral-900">
              Support and Validation
            </h2>
          </div>
          <p className="text-neutral-700 mb-8 leading-relaxed">
            Not all news from home was bad. Rizal also received heartening reports of support 
            for his work, showing that not everyone in the Philippines was cowed by Spanish oppression.
          </p>

          <div className="space-y-6">
            {goodNews.map((news) => (
              <div 
                key={news.id}
                className="bg-white rounded-xl p-6 shadow-md border-l-4 border-green-500"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-16 h-16 rounded-lg bg-green-100 flex items-center justify-center">
                    <Heart className="w-8 h-8 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-display font-bold text-xl text-neutral-900">
                        {news.title}
                      </h3>
                      <span className="text-sm text-neutral-500">{news.date}</span>
                    </div>
                    <p className="text-neutral-700 leading-relaxed mb-4">
                      {news.description}
                    </p>
                    <div className="bg-green-50 rounded-lg p-4 border border-green-100">
                      <p className="text-sm font-semibold text-neutral-900 mb-1">
                        Impact on Rizal:
                      </p>
                      <p className="text-sm text-neutral-700 leading-relaxed">
                        {news.impact}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mental State */}
      <section className="section-container py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-neutral-900 text-white rounded-xl p-8 md:p-12">
            <h2 className="text-3xl font-display font-bold mb-6">
              The Weight of Knowledge
            </h2>
            <div className="space-y-4 leading-relaxed">
              <p>
                Imagine the psychological burden Rizal carried: working peacefully in the British Museum 
                by day, creating art with Gertrude, enjoying intellectual conversations over tea with 
                Dr. Rost - while knowing that back home, people were being persecuted, arrested, and 
                exiled because of ideas he helped spread.
              </p>
              <p>
                His brother-in-law was exiled. His friend was in prison. His family faced harassment. 
                All because they were connected to him or possessed his book.
              </p>
              <p>
                This knowledge made any thought of settling down in London impossible. How could he 
                marry Gertrude and live comfortably in England while his countrymen suffered? 
                How could he abandon his mission when the persecution only proved how desperately it was needed?
              </p>
              <p className="text-xl font-display italic text-primary-300">
                The news from home was a constant reminder: his work was not theoretical or academic - 
                it had real, immediate consequences for real people he loved.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Contrast */}
      <section className="section-container py-12">
        <div className="bg-white rounded-xl p-8 shadow-lg">
          <h2 className="text-2xl font-display font-bold text-neutral-900 mb-8 text-center">
            Two Worlds, One Man
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h3 className="font-display font-bold text-xl text-green-900 mb-4">
                In London
              </h3>
              <ul className="space-y-2 text-neutral-700">
                <li className="flex gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Peaceful research at British Museum</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Intellectual freedom and discourse</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Warm friendships and support</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Safe haven from tyranny</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-600">✓</span>
                  <span>Possibility of personal happiness</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6 border border-red-200">
              <h3 className="font-display font-bold text-xl text-red-900 mb-4">
                In the Philippines
              </h3>
              <ul className="space-y-2 text-neutral-700">
                <li className="flex gap-2">
                  <span className="text-red-600">✗</span>
                  <span>Persecution of reformists</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600">✗</span>
                  <span>Censorship and suppression</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600">✗</span>
                  <span>Exile and imprisonment</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600">✗</span>
                  <span>Spanish colonial tyranny</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600">✗</span>
                  <span>His people suffering for his ideas</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="section-container py-12">
        <div className="max-w-4xl mx-auto bg-primary-900 text-white rounded-xl p-8">
          <h2 className="text-2xl font-display font-bold mb-4">
            The Urgency of His Mission
          </h2>
          <p className="leading-relaxed">
            The news from home - both good and bad - transformed Rizal's London work from abstract 
            intellectual exercise into urgent necessity. Every annotation of Morga, every article for 
            La Solidaridad, every sculpture that symbolized oppression, was no longer just scholarly 
            or artistic output. It was ammunition in a fight that was claiming real victims, including 
            his own family and friends. This is why he left Gertrude. This is why he sacrificed personal 
            happiness. The news from home made it impossible to do otherwise.
          </p>
        </div>
      </section>
    </div>
  );
}
