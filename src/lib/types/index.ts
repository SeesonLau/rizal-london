export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  category: 'arrival' | 'people' | 'research' | 'art' | 'politics' | 'personal' | 'departure';
  links?: {
    text: string;
    href: string;
    type: 'person' | 'place' | 'artifact' | 'theme';
  }[];
  image?: string;
}

export interface Person {
  id: string;
  name: string;
  nickname?: string;
  role: string;
  image: string;
  imageDimensions: { width: number; height: number };
  met: string;
  relationship: string;
  significance: string;
  background?: string;
  relatedEvents: string[];
  connections?: string[];
}

export interface Annotation {
  id: string;
  topic: string;
  morgaText: string;
  rizalResponse: string;
  significance: string;
}

export interface Artwork {
  id: string;
  title: string;
  date: string;
  type: 'sculpture' | 'carving' | 'painting';
  image: string;
  imageDimensions: { width: number; height: number };
  location: string;
  helper?: string;
  fate: string;
  significance: string;
  description: string;
}

export interface Article {
  id: string;
  title: string;
  date: string;
  pseudonym?: string;
  topic: string;
  summary: string;
}

export interface NewsItem {
  id: string;
  date: string;
  type: 'good' | 'bad';
  title: string;
  description: string;
  impact: string;
}

export interface ThematicSection {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon: string;
}
