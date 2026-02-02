import { NewsItem } from '../types';

export const newsItems: NewsItem[] = [
  {
    id: 'anti-friar-petition',
    date: 'March 1, 1888',
    type: 'bad',
    title: 'Anti-Friar Petition Persecution',
    description: '800 patriots signed petition (written by M. del Pilar) requesting expulsion of friars to Queen Regent. Many signatories were subsequently persecuted.',
    impact: 'Showed Rizal that reform efforts in the Philippines were being violently suppressed, increasing urgency of his work in Europe.'
  },
  {
    id: 'family-persecution',
    date: 'January 1889',
    type: 'bad',
    title: 'Family Persecution',
    description: 'Brother-in-law Manuel T. Hidalgo (married to Saturnina) was exiled to Bohol by Governor General Weyler. Calamba tenants, including the Rizal family, were persecuted for agrarian reform petition.',
    impact: 'Made Rizal\'s work personal. His family was suffering because of their connection to him and the reform movement.'
  },
  {
    id: 'viado-arrest',
    date: 'January 1889',
    type: 'bad',
    title: 'Friend Arrested',
    description: 'Laureano Viado was arrested and jailed in Bilibid Prison. His crime: a copy of Noli Me Tangere was found in his house.',
    impact: 'Demonstrated the severe repression of his literary work and the danger it posed to those who possessed it.'
  },
  {
    id: 'spanish-attacks',
    date: '1888-1889',
    type: 'bad',
    title: 'Attacks in Spanish Cortes',
    description: 'Furious attacks by Senators Salamanca and Vida in the Spanish parliament. Spanish newspapers Desengaños (Retana) and Quioquiap (Pablo Feced) published vicious criticisms.',
    impact: 'Showed that Rizal\'s writings had struck a nerve with the colonial establishment, validating the power of his words.'
  },
  {
    id: 'garcia-defense',
    date: 'January 1889',
    type: 'good',
    title: 'Father Garcia\'s Defense of Noli',
    description: 'Rev. Vicente Garcia, Canon of Manila Cathedral, courageously defended Noli Me Tangere against friar attacks. Rizal wrote personal thanks to Father Garcia on January 7, 1891.',
    impact: 'Provided moral support and validation. A Filipino priest standing up for truth and justice showed that not all clergy were corrupt.'
  }
];

export const getBadNews = (): NewsItem[] => {
  return newsItems.filter(item => item.type === 'bad');
};

export const getGoodNews = (): NewsItem[] => {
  return newsItems.filter(item => item.type === 'good');
};
