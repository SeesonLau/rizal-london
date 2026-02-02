import { Artwork } from '../types';

export const artworks: Artwork[] = [
  {
    id: 'prometheus-bound',
    title: 'Prometheus Bound',
    date: 'February 1889',
    type: 'sculpture',
    image: '/images/sculptures/prometheus-bound.jpg',
    imageDimensions: { width: 269, height: 373 },
    location: '37 Chalcot Crescent, London',
    helper: 'Gertrude Beckett prepared the clay',
    fate: 'Given to Dr. Ferdinand Blumentritt in 1890 in Brussels',
    significance: 'Symbolizes the Filipino people bound by colonial chains, suffering for bringing enlightenment to their nation.',
    description: 'A powerful sculpture depicting Prometheus chained to a rock, representing Rizal\'s view of the Philippines suffering under Spanish oppression. The mythological figure who brought fire to humanity mirrors Rizal\'s mission to enlighten his countrymen.'
  },
  {
    id: 'triumph-death-over-life',
    title: 'The Triumph of Death over Life',
    date: 'February 1889',
    type: 'sculpture',
    image: '/images/sculptures/triumph-death-over-life.jpg',
    imageDimensions: { width: 549, height: 1024 },
    location: '37 Chalcot Crescent, London',
    helper: 'Gertrude Beckett prepared the clay',
    fate: 'Given to Dr. Ferdinand Blumentritt in 1890 in Brussels',
    significance: 'Represents the colonial oppression that was killing Filipino culture and spirit.',
    description: 'A haunting sculpture showing a skeleton (Death) embracing a female figure (Life), symbolizing how Spanish colonial rule was strangling the life out of Philippine society and culture.'
  },
  {
    id: 'triumph-science-over-death',
    title: 'The Triumph of Science over Death',
    date: 'February 1889',
    type: 'sculpture',
    image: '/images/sculptures/triumph-science-over-death.jpg',
    imageDimensions: { width: 265, height: 737 },
    location: '37 Chalcot Crescent, London',
    helper: 'Gertrude Beckett prepared the clay',
    fate: 'Given to Dr. Ferdinand Blumentritt in 1890 in Brussels',
    significance: 'Expresses hope that knowledge and education would overcome ignorance and oppression.',
    description: 'An uplifting sculpture depicting a figure rising above a skull, representing how education, reason, and enlightenment would ultimately triumph over the death-dealing forces of colonialism and superstition.'
  },
  {
    id: 'beckett-sisters',
    title: 'Heads of the Three Beckett Sisters',
    date: 'March 1889',
    type: 'carving',
    image: '/images/sculptures/beckett-sisters-carving.jpg',
    imageDimensions: { width: 222, height: 227 },
    location: '37 Chalcot Crescent, London',
    fate: 'Left as farewell gift to Gertrude Beckett upon departure',
    significance: 'A personal memento representing his affection for the family and his sacrifice of personal happiness for national duty.',
    description: 'A composite wood carving featuring the three Beckett sisters. This intimate work was Rizal\'s farewell gift to Gertrude, created just before he left London to help her forget him and to remember their time together.'
  },
  {
    id: 'julius-caesar',
    title: 'Bust of Julius Caesar',
    date: 'December 1888',
    type: 'sculpture',
    image: '/images/sculptures/julius-caesar-bust.jpg',
    imageDimensions: { width: 193, height: 261 },
    location: '37 Chalcot Crescent, London',
    fate: 'Given to Dr. Ferdinand Blumentritt as Christmas gift',
    significance: 'Demonstrated his classical education and artistic skill while honoring his dear friend.',
    description: 'A classical-style bust of Julius Caesar, created as a Christmas gift for Dr. Blumentritt. The choice of subject reflected Rizal\'s deep knowledge of history and classical civilization.'
  },
  {
    id: 'emperor-augustus',
    title: 'Bust of Emperor Augustus',
    date: 'December 1888',
    type: 'sculpture',
    image: '/images/sculptures/augustus-bust.jpg',
    imageDimensions: { width: 366, height: 624 },
    location: '37 Chalcot Crescent, London',
    fate: 'Given to Dr. Czepelak (Polish scholar) as Christmas gift',
    significance: 'Showed his generosity and ability to create gifts worthy of scholars.',
    description: 'A detailed bust of Emperor Augustus, demonstrating Rizal\'s mastery of classical sculpture techniques. Created as a Christmas gift for Dr. Czepelak, a Polish scholar in his intellectual circle.'
  }
];

export const getArtworkById = (id: string): Artwork | undefined => {
  return artworks.find(artwork => artwork.id === id);
};

export const getArtworksByType = (type: Artwork['type']): Artwork[] => {
  return artworks.filter(artwork => artwork.type === type);
};
