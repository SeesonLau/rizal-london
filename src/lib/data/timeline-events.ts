import { TimelineEvent } from '../types';

export const timelineEvents: TimelineEvent[] = [
  {
    id: 'arrival-liverpool',
    date: '1888-05-24',
    title: 'Arrived in Liverpool',
    description: 'Rizal arrived at Liverpool, England aboard the palatial ship "City of Rome" from New York. Spent one night at Adelphi Hotel.',
    category: 'arrival',
    image: '/images/locations/ss-city-of-rome.jpg',
    links: [
      { text: 'City of Rome', href: '/thematic/personal-life#voyage', type: 'place' }
    ]
  },
  {
    id: 'arrival-london',
    date: '1888-05-25',
    title: 'Traveled to London',
    description: 'Traveled by train from Liverpool to London. Initially stayed as guest at the home of Dr. Antonio Ma. Regidor.',
    category: 'arrival',
    links: [
      { text: 'Dr. Antonio Ma. Regidor', href: '/thematic/people/antonio-regidor', type: 'person' }
    ]
  },
  {
    id: 'chalcot-crescent',
    date: '1888-05-31',
    title: 'Found Permanent Lodging',
    description: 'Found permanent boarding at 37 Chalcot Crescent, Primrose Hill with the Beckett family.',
    category: 'personal',
    image: '/images/locations/chalcot-crescent.jpg',
    links: [
      { text: 'Beckett Family', href: '/thematic/personal-life#beckett-family', type: 'person' },
      { text: 'Personal Life', href: '/thematic/personal-life', type: 'theme' }
    ]
  },
  {
    id: 'meet-rost',
    date: '1888-06-02',
    title: 'First Meeting with Dr. Reinhold Rost',
    description: 'Met Dr. Reinhold Rost, who would call him "una perla de hombre" (a pearl of a man). They discussed languages, Sanskrit words in Tagalog.',
    category: 'people',
    links: [
      { text: 'Dr. Reinhold Rost', href: '/thematic/people/reinhold-rost', type: 'person' }
    ]
  },
  {
    id: 'british-museum',
    date: '1888-08-16',
    title: 'Registered at British Museum',
    description: 'Officially registered as reader at the British Museum Reading Room to begin research on Morga\'s "Sucesos de las Islas Filipinas".',
    category: 'research',
    image: '/images/locations/british-museum-reading-room.jpg',
    links: [
      { text: 'British Museum', href: '/thematic/morga-annotations#british-museum', type: 'place' },
      { text: 'Morga Annotations', href: '/thematic/morga-annotations', type: 'theme' }
    ]
  },
  {
    id: 'morga-work-begins',
    date: '1888-08-20',
    title: 'Started Copying Morga',
    description: 'Began copying by hand the entire first edition of Antonio de Morga\'s "Sucesos de las Islas Filipinas" and writing annotations.',
    category: 'research',
    links: [
      { text: 'Morga\'s Sucesos', href: '/thematic/morga-annotations', type: 'artifact' }
    ]
  },
  {
    id: 'paris-trip-sept',
    date: '1888-09-01',
    title: 'Research Trip to Paris',
    description: 'Visited Paris for one week to search for more historical materials at the Bibliothèque Nationale.',
    category: 'research',
    image: '/images/locations/bibliotheque-nationale.jpg',
  },
  {
    id: 'barcelona-visit',
    date: '1888-12-11',
    title: 'Met Del Pilar and Ponce',
    description: 'Traveled to Barcelona, Spain and met Marcelo H. del Pilar and Mariano Ponce in person for the first time. They exchanged ideas and promised to cooperate in the fight for reforms.',
    category: 'people',
    links: [
      { text: 'Marcelo H. del Pilar', href: '/thematic/people/marcelo-del-pilar', type: 'person' },
      { text: 'Mariano Ponce', href: '/thematic/people/mariano-ponce', type: 'person' }
    ]
  },
  {
    id: 'la-solidaridad-founded',
    date: '1888-12-13',
    title: 'La Solidaridad Founded',
    description: 'La Solidaridad newspaper was founded in Barcelona by Filipino ilustrados seeking reforms.',
    category: 'politics',
    image: '/images/artifacts/la-solidaridad-newspaper.jpg',
    links: [
      { text: 'La Solidaridad', href: '/thematic/la-solidaridad', type: 'theme' }
    ]
  },
  {
    id: 'christmas',
    date: '1888-12-24',
    title: 'Christmas with the Becketts',
    description: 'Returned to London from Barcelona trip. Celebrated Christmas with the Beckett family. Exchanged gifts including busts of Julius Caesar and Emperor Augustus.',
    category: 'personal',
    links: [
      { text: 'Personal Life', href: '/thematic/personal-life#christmas', type: 'theme' },
      { text: 'Artistic Works', href: '/thematic/artistic-works', type: 'theme' }
    ]
  },
  {
    id: 'president-pandangal',
    date: '1888-12-31',
    title: 'Named President of La Solidaridad',
    description: 'Chosen by unanimous vote as "President Pandangal" of Asociacion La Solidaridad.',
    category: 'politics',
    links: [
      { text: 'La Solidaridad', href: '/thematic/la-solidaridad#presidency', type: 'theme' }
    ]
  },
  {
    id: 'bad-news-persecution',
    date: '1889-01-15',
    title: 'News of Family Persecution',
    description: 'Received disturbing news: Brother-in-law Manuel T. Hidalgo exiled to Bohol; friend Laureano Viado arrested and jailed in Bilibid for having copy of Noli.',
    category: 'personal',
    links: [
      { text: 'News from Home', href: '/thematic/news-from-home#persecution', type: 'theme' }
    ]
  },
  {
    id: 'garcia-defense',
    date: '1889-01-20',
    title: 'Father Garcia Defends Noli',
    description: 'Received good news that Rev. Vicente Garcia, Canon of Manila Cathedral, defended Noli against friar attacks.',
    category: 'politics',
    links: [
      { text: 'News from Home', href: '/thematic/news-from-home#defense', type: 'theme' }
    ]
  },
  {
    id: 'malolos-letter',
    date: '1889-02-17',
    title: 'Letter to Young Women of Malolos',
    description: 'Wrote famous "Letter to the Young Women of Malolos" in Tagalog, praising 20 brave women who petitioned for night school to study Spanish.',
    category: 'politics',
    links: [
      { text: 'La Solidaridad', href: '/thematic/la-solidaridad#writings', type: 'theme' }
    ]
  },
  {
    id: 'sculptures-completed',
    date: '1889-02-28',
    title: 'Completed Major Sculptures',
    description: 'Completed sculptural works with Gertrude\'s help: "Prometheus Bound," "The Triumph of Death over Life," "The Triumph of Science over Death," and "Heads of 3 Beckett Sisters."',
    category: 'art',
    links: [
      { text: 'Artistic Works', href: '/thematic/artistic-works', type: 'theme' },
      { text: 'Gertrude Beckett', href: '/thematic/people/gertrude-beckett', type: 'person' }
    ]
  },
  {
    id: 'departure',
    date: '1889-03-19',
    title: 'Departure from London',
    description: 'Suddenly left London for Paris to prepare for the Universal Exposition and to help Gertrude forget him. Left the composite wood carving of Beckett sisters as farewell gift.',
    category: 'departure',
    image: '/images/historical/eiffel-tower-construction.jpg',
    links: [
      { text: 'Gertrude Beckett', href: '/thematic/people/gertrude-beckett', type: 'person' },
      { text: 'Personal Life', href: '/thematic/personal-life#departure', type: 'theme' }
    ]
  }
];

export const getEventsByCategory = (category: TimelineEvent['category']) => {
  return timelineEvents.filter(event => event.category === category);
};

export const getEventsByDateRange = (startDate: string, endDate: string) => {
  return timelineEvents.filter(event => 
    event.date >= startDate && event.date <= endDate
  );
};
