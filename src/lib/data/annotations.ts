import { Annotation } from '../types';

export const annotations: Annotation[] = [
  {
    id: 'bagoong',
    topic: 'Bagoong (Fermented Fish)',
    morgaText: 'The natives ate fish "which they know is best when it has started to rot and stink."',
    rizalResponse: 'This is another preoccupation of the Spaniards who treat food to which they are not accustomed with disgust...This fish is BAGOONG and those who have eaten it know that it neither is nor should be rotten.',
    significance: 'Demonstrates how Spanish writers dismissed Filipino food culture due to their own cultural biases, not objective observation.'
  },
  {
    id: 'trade',
    topic: 'Pre-Colonial Trade',
    morgaText: 'The natives had little commerce and traded only in small quantities.',
    rizalResponse: 'This is false. The archipelago had extensive trade networks with China, Japan, Borneo, Siam, and the Moluccas. Chinese and Japanese merchants regularly visited Philippine ports long before Spanish arrival.',
    significance: 'Proves Filipinos had sophisticated economic systems and international trade relations before colonization.'
  },
  {
    id: 'writing',
    topic: 'Writing System',
    morgaText: 'The natives had no letters or writing before the Spanish came.',
    rizalResponse: 'This is completely erroneous. The Filipinos had their own alphabet and writing system called Baybayin, which was widely used throughout the islands. Spanish friars themselves documented this in early reports.',
    significance: 'Establishes that Filipinos had their own literary culture and were not illiterate savages as portrayed.'
  },
  {
    id: 'government',
    topic: 'Political Organization',
    morgaText: 'The natives lived without laws or organized government.',
    rizalResponse: 'The barangays had well-established codes of law and governance. Each community had its own datu or chief, councils of elders, and clearly defined legal procedures for resolving disputes.',
    significance: 'Refutes the colonial narrative that Filipinos needed Spanish civilization to have organized society.'
  },
  {
    id: 'religion',
    topic: 'Religious Beliefs',
    morgaText: 'The natives were mere devil-worshippers without any true religion.',
    rizalResponse: 'The ancient Filipinos had complex religious beliefs including a supreme deity (Bathala), lesser gods, and sophisticated spiritual practices. They had priests (babaylan), temples, and elaborate rituals.',
    significance: 'Demonstrates that Filipinos had developed spiritual and philosophical systems before Christianity.'
  }
];

export const getAnnotationById = (id: string): Annotation | undefined => {
  return annotations.find(annotation => annotation.id === id);
};
