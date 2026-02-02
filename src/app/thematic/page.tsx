import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Users, BookOpen, Palette, Newspaper, Home, Globe } from 'lucide-react';

export default function ThematicPage() {
  const themes = [
    {
      id: 'people',
      title: 'People',
      description: 'Meet the intellectual circle and personal connections that influenced Rizal during his London stay.',
      icon: Users,
      href: '/thematic/people',
      image: '/images/people/reinhold-rost.jpg',
      highlights: ['Dr. Reinhold Rost', 'Gertrude Beckett', 'Dr. Antonio Regidor', 'Del Pilar & Ponce']
    },
    {
      id: 'morga',
      title: 'Morga Annotations & British Museum',
      description: 'Explore his groundbreaking research that proved Filipino civilization existed before Spanish colonization.',
      icon: BookOpen,
      href: '/thematic/morga-annotations',
      image: '/images/locations/british-museum-reading-room.jpg',
      highlights: ['British Museum', 'Morga\'s Sucesos', 'Annotation Examples', 'Research Timeline']
    },
    {
      id: 'art',
      title: 'Artistic Works',
      description: 'View the sculptures and carvings that expressed his deepest philosophical thoughts.',
      icon: Palette,
      href: '/thematic/artistic-works',
      image: '/images/sculptures/triumph-death-over-life.jpg',
      highlights: ['Prometheus Bound', 'Triumph of Death', 'Beckett Sisters Carving', 'Classical Busts']
    },
    {
      id: 'solidaridad',
      title: 'La Solidaridad',
      description: 'Discover his role as President and the powerful articles he wrote for the reform movement.',
      icon: Newspaper,
      href: '/thematic/la-solidaridad',
      image: '/images/artifacts/la-solidaridad-newspaper.jpg',
      highlights: ['Founding', 'Presidency', 'Articles', 'Impact on Reform Movement']
    },
    {
      id: 'personal',
      title: 'Personal Life',
      description: 'Experience daily life at Chalcot Crescent, his relationship with Gertrude, and the sacrifice he made.',
      icon: Home,
      href: '/thematic/personal-life',
      image: '/images/people/gertrude-beckett.jpg',
      highlights: ['Chalcot Crescent', 'Gertrude Romance', 'Daily Activities', 'Christmas 1888']
    },
    {
      id: 'news',
      title: 'News from Home',
      description: 'Understand the persecution and support from the Philippines that drove his urgent mission.',
      icon: Globe,
      href: '/thematic/news-from-home',
      image: '/images/people/vicente-garcia-statue.jpg',
      highlights: ['Family Persecution', 'Friend Arrested', 'Father Garcia\'s Defense', 'Spanish Attacks']
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white py-20">
        <div className="section-container">
          <Link 
            href="/" 
            className="inline-flex items-center text-neutral-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
            Thematic Sections
          </h1>
          <div className="accent-line mb-6" />
          <p className="text-xl text-neutral-300 max-w-3xl leading-relaxed">
            Explore different aspects of Rizal's London experience through six comprehensive themes. 
            Each section provides in-depth context, analysis, and connections to related events.
          </p>
        </div>
      </section>

      {/* Themes Grid */}
      <section className="section-container py-16">
        <div className="grid md:grid-cols-2 gap-8">
          {themes.map((theme, index) => {
            const Icon = theme.icon;
            return (
              <Link
                key={theme.id}
                href={theme.href}
                className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2"
              >
                <div className="relative h-64 bg-neutral-200">
                  <Image
                    src={theme.image}
                    alt={theme.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/50 to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <Icon className="w-10 h-10 text-primary-400 mb-2" />
                    <h2 className="text-3xl font-display font-bold text-white">
                      {theme.title}
                    </h2>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-neutral-700 leading-relaxed mb-4">
                    {theme.description}
                  </p>

                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-neutral-900">Key Topics:</p>
                    <ul className="grid grid-cols-2 gap-2">
                      {theme.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-sm text-neutral-600 flex items-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mr-2" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 text-primary-600 font-semibold group-hover:text-primary-700 flex items-center">
                    Explore Section
                    <ArrowLeft className="w-4 h-4 ml-2 rotate-180 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Alternative Navigation */}
      <section className="section-container py-16">
        <div className="bg-neutral-900 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-display font-bold mb-4">
            Prefer Chronological Order?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto text-neutral-300">
            View all events in the order they happened, from May 1888 to March 1889
          </p>
          <Link
            href="/chronological"
            className="inline-flex items-center px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors"
          >
            View Timeline
          </Link>
        </div>
      </section>
    </div>
  );
}
