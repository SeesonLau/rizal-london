import { Person } from '../types';

export const people: Person[] = [
  {
    id: 'antonio-regidor',
    name: 'Dr. Antonio Ma. Regidor',
    role: 'Practicing Lawyer in London',
    image: '/images/people/antonio-regidor.png',
    imageDimensions: { width: 152, height: 213 },
    met: 'May 25, 1888 in London',
    relationship: 'First host and political mentor',
    significance: 'Provided legal and political insights to Rizal. An exile of the 1872 Cavite Mutiny who had established himself in London.',
    background: 'One of the Filipino ilustrados exiled after the 1872 Cavite Mutiny. He became a successful lawyer in London and was well-connected in intellectual circles.',
    relatedEvents: ['arrival-london'],
    connections: ['reinhold-rost']
  },
  {
    id: 'reinhold-rost',
    name: 'Dr. Reinhold Rost',
    role: 'Librarian of Ministry of Foreign Affairs',
    image: '/images/people/reinhold-rost.jpg',
    imageDimensions: { width: 210, height: 280 },
    met: 'June 2, 1888 in London',
    relationship: 'Mentor and intellectual guide',
    significance: 'Authority on Malayan languages who recommended Rizal to British Museum authorities. Called Rizal "una perla de hombre" (a pearl of a man).',
    background: 'Distinguished orientalist and authority on Malayan languages. His endorsement opened doors for Rizal at the British Museum.',
    relatedEvents: ['meet-rost', 'british-museum'],
    connections: ['antonio-regidor']
  },
  {
    id: 'gertrude-beckett',
    name: 'Gertrude Beckett',
    nickname: 'Gettie / Tottie',
    role: 'Eldest daughter of the Beckett Family',
    image: '/images/people/gertrude-beckett.jpg',
    imageDimensions: { width: 222, height: 227 },
    met: 'Late May 1888 at 37 Chalcot Crescent',
    relationship: 'Romantic interest and artistic assistant',
    significance: 'Fell deeply in love with Rizal. Assisted him with his artistic works by mixing colors and preparing clay. Their relationship represented a personal sacrifice for his national mission.',
    background: 'Member of a respectable British family who opened their home to Rizal. She provided emotional support and practical assistance during his London stay.',
    relatedEvents: ['chalcot-crescent', 'christmas', 'sculptures-completed', 'departure'],
    connections: []
  },
  {
    id: 'marcelo-del-pilar',
    name: 'Marcelo H. del Pilar',
    role: 'Filipino Propagandist and Journalist',
    image: '/images/people/del-pilar.jpg',
    imageDimensions: { width: 971, height: 1484 },
    met: 'December 11, 1888 in Barcelona, Spain',
    relationship: 'Fellow reformist and collaborator',
    significance: 'One of the leaders of the Propaganda Movement. They exchanged ideas and promised to cooperate in the fight for reforms.',
    background: 'Prominent Filipino writer and revolutionary leader who edited La Solidaridad after Rizal declined the position.',
    relatedEvents: ['barcelona-visit', 'la-solidaridad-founded'],
    connections: ['mariano-ponce']
  },
  {
    id: 'mariano-ponce',
    name: 'Mariano Ponce',
    role: 'Filipino Physician and Propagandist',
    image: '/images/people/mariano-ponce.jpg',
    imageDimensions: { width: 400, height: 400 },
    met: 'December 11, 1888 in Barcelona, Spain',
    relationship: 'Fellow reformist and collaborator',
    significance: 'Active member of the Propaganda Movement who worked closely with Rizal on reform initiatives.',
    background: 'Filipino physician and journalist who contributed to the Philippine independence movement through his writings.',
    relatedEvents: ['barcelona-visit', 'la-solidaridad-founded'],
    connections: ['marcelo-del-pilar']
  },
  {
    id: 'vicente-garcia',
    name: 'Rev. Vicente Garcia',
    role: 'Canon of Manila Cathedral',
    image: '/images/people/vicente-garcia-statue.jpg',
    imageDimensions: { width: 3456, height: 4608 },
    met: 'Never met in person (correspondence only)',
    relationship: 'Defender of his work',
    significance: 'Courageously defended Noli Me Tangere against friar attacks, validating Rizal\'s work from within the Church.',
    background: 'Filipino priest who stood up for truth and justice despite pressure from Spanish friars.',
    relatedEvents: ['garcia-defense'],
    connections: []
  }
];

export const getPersonById = (id: string): Person | undefined => {
  return people.find(person => person.id === id);
};

export const getConnectedPeople = (personId: string): Person[] => {
  const person = getPersonById(personId);
  if (!person || !person.connections) return [];
  
  return person.connections
    .map(id => getPersonById(id))
    .filter((p): p is Person => p !== undefined);
};
