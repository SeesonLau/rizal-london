import Hero from '@/components/layout/Hero';
import Image from 'next/image';
import Link from 'next/link';
import { Users, BookOpen, Palette, Newspaper, Home as HomeIcon, Globe } from 'lucide-react';

export default function HomePage() {
  const thematicSections = [
    {
      id: 'people',
      title: 'People',
      description: 'The intellectual circle and personal connections that shaped his London experience',
      icon: Users,
      href: '/thematic/people',
      image: '/images/people/rizal-del-pilar-ponce.jpg',
      imageDimensions: { width: 670, height: 900 }
    },
    {
      id: 'morga',
      title: 'Morga Annotations',
      description: 'His groundbreaking research at the British Museum that proved Filipino civilization',
      icon: BookOpen,
      href: '/thematic/morga-annotations',
      image: '/images/artifacts/sucesos-cover.jpg',
      imageDimensions: { width: 375, height: 550 }
    },
    {
      id: 'art',
      title: 'Artistic Works',
      description: 'Sculptures and carvings that expressed his deepest thoughts and feelings',
      icon: Palette,
      href: '/thematic/artistic-works',
      image: '/images/sculptures/prometheus-bound.jpg',
      imageDimensions: { width: 269, height: 373 }
    },
    {
      id: 'solidaridad',
      title: 'La Solidaridad',
      description: 'His leadership in the reform movement and powerful writings for change',
      icon: Newspaper,
      href: '/thematic/la-solidaridad',
      image: '/images/artifacts/la-solidaridad-newspaper.jpg',
      imageDimensions: { width: 528, height: 720 }
    },
    {
      id: 'personal',
      title: 'Personal Life',
      description: 'Daily life at Chalcot Crescent and his relationship with the Beckett family',
      icon: HomeIcon,
      href: '/thematic/personal-life',
      image: '/images/locations/chalcot-crescent.jpg',
      imageDimensions: { width: 735, height: 491 }
    },
    {
      id: 'news',
      title: 'News from Home',
      description: 'Persecution, support, and events in the Philippines that drove his mission',
      icon: Globe,
      href: '/thematic/news-from-home',
      image: '/images/people/vicente-garcia-statue.jpg',
      imageDimensions: { width: 3456, height: 4608 }
    },
  ];

  return (
    <>
      <Hero />

      {/* Why London Section */}
      <section className="section-container py-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title text-center mb-4">Why London?</h2>
            <div className="accent-line mx-auto mb-6" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl bg-neutral-100 hover:bg-neutral-200 transition-colors">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary-100 flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-3">English Language</h3>
              <p className="text-neutral-700 leading-relaxed">
                To improve his knowledge of the English language and engage with British scholarship
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-neutral-100 hover:bg-neutral-200 transition-colors">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary-100 flex items-center justify-center">
                <Users className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-3">British Museum</h3>
              <p className="text-neutral-700 leading-relaxed">
                To study and annotate the rare copy of Morga's "Sucesos de las Islas Filipinas"
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-neutral-100 hover:bg-neutral-200 transition-colors">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary-100 flex items-center justify-center">
                <Globe className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-3">Safe Haven</h3>
              <p className="text-neutral-700 leading-relaxed">
                London was a sanctuary from Spanish tyranny, allowing him to work freely
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Themes Section */}
      <section className="section-container py-20 bg-neutral-100">
        <div className="text-center mb-16">
          <h2 className="section-title text-center mb-4">Explore by Theme</h2>
          <div className="accent-line mx-auto mb-6" />
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Discover different aspects of Rizal's London experience through six thematic sections
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {thematicSections.map((section, index) => {
            const Icon = section.icon;
            return (
              <Link
                key={section.id}
                href={section.href}
                className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-56 overflow-hidden bg-neutral-200">
                  <Image
                    src={section.image}
                    alt={section.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <Icon className="w-8 h-8 text-primary-400" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-xl mb-2 group-hover:text-primary-600 transition-colors">
                    {section.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed text-sm">
                    {section.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/thematic"
            className="inline-flex items-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors"
          >
            View All Themes
          </Link>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="section-container py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-5xl font-display font-bold text-primary-600 mb-2">10</div>
            <div className="text-neutral-600 font-medium">Months in London</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-display font-bold text-primary-600 mb-2">6</div>
            <div className="text-neutral-600 font-medium">Major Sculptures</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-display font-bold text-primary-600 mb-2">5+</div>
            <div className="text-neutral-600 font-medium">Articles Written</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-display font-bold text-primary-600 mb-2">1</div>
            <div className="text-neutral-600 font-medium">Annotated Masterwork</div>
          </div>
        </div>
      </section>
    </>
  );
}
