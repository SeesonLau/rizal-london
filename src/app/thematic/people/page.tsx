import { people } from '@/lib/data/people';
import PersonCard from '@/components/people/PersonCard';
import Link from 'next/link';
import { ArrowLeft, Users } from 'lucide-react';

export default function PeoplePage() {
  return (
    <div className="min-h-screen bg-sepia-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-purple-900 via-brown-900 to-brown-950 text-white py-20">
        <div className="section-container">
          <Link 
            href="/thematic" 
            className="inline-flex items-center text-sepia-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Themes
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <Users className="w-12 h-12 text-purple-400" />
            <h1 className="text-5xl md:text-6xl font-display font-bold">
              People
            </h1>
          </div>
          <div className="accent-line mb-6" />
          <p className="text-xl text-sepia-200 max-w-3xl leading-relaxed">
            During his 10 months in London, Rizal formed meaningful connections with intellectuals, 
            fellow reformists, and the Beckett family. These relationships shaped his work and 
            personal life in profound ways.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-container py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-sepia-100 rounded-xl p-8 shadow-md border-2 border-sepia-300">
            <h2 className="text-2xl font-display font-bold text-brown-900 mb-4">
              Intellectual Circle & Personal Connections
            </h2>
            <p className="text-brown-700 leading-relaxed mb-4">
              London's intellectual atmosphere provided Rizal with mentors, collaborators, and friends 
              who supported his research and political activities. From distinguished orientalists at 
              the British Museum to fellow Filipino reformists visiting from Spain, these connections 
              were crucial to his mission.
            </p>
            <p className="text-brown-700 leading-relaxed">
              His relationship with the Beckett family, particularly Gertrude, added a deeply personal 
              dimension to his London experience, ultimately forcing him to choose between personal 
              happiness and national duty.
            </p>
          </div>
        </div>
      </section>

      {/* People Grid */}
      <section className="section-container py-12">
        <h2 className="text-3xl font-display font-bold text-brown-900 mb-8 text-center">
          Key Figures
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {people.map((person) => (
            <PersonCard key={person.id} person={person} />
          ))}
        </div>
      </section>

      {/* Network Overview */}
      <section className="section-container py-12">
        <div className="bg-brown-950 rounded-2xl p-12 text-center text-white border-2 border-brown-800">
          <h2 className="text-3xl font-display font-bold mb-4">
            Network of Connections
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto text-sepia-200">
            These individuals were interconnected, forming a network of support, 
            mentorship, and collaboration that enabled Rizal's scholarly and political work.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="bg-brown-900 px-4 py-2 rounded-full border border-sepia-700">
              Mentors & Guides
            </div>
            <div className="bg-brown-900 px-4 py-2 rounded-full border border-sepia-700">
              Fellow Reformists
            </div>
            <div className="bg-brown-900 px-4 py-2 rounded-full border border-sepia-700">
              Personal Connections
            </div>
            <div className="bg-brown-900 px-4 py-2 rounded-full border border-sepia-700">
              Defenders from Home
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}