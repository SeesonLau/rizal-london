import { Article } from '../types';

export const laSolidaridadInfo = {
  founded: 'December 13, 1888',
  location: 'Barcelona, Spain',
  purpose: 'Official newspaper of Filipino ilustrados seeking representation in the Spanish Cortes Generales',
  rizalRole: 'Named "President Pandangal" on December 31, 1888',
  editorshipOffer: 'Rizal declined the editorship to focus on annotating Morga\'s Sucesos',
  significance: 'Central organ of the Propaganda Movement advocating for reforms in the Philippines'
};

export const articles: Article[] = [
  {
    id: 'indolencia',
    title: 'Sobre la indolencia de los filipinos',
    date: '1890',
    pseudonym: 'Dimasalang',
    topic: 'Analysis of Filipino character',
    summary: 'A series of essays refuting the Spanish accusation that Filipinos were lazy. Rizal argued that any perceived indolence was the result of colonial oppression, not inherent Filipino character.'
  },
  {
    id: 'cien-anos',
    title: 'Filipinas dentro de cien años',
    date: '1890',
    pseudonym: 'Laong Laan',
    topic: 'Future of the Philippines',
    summary: 'A prophetic series of articles analyzing the political future of the Philippines. Rizal predicted that without reforms, the Philippines would seek independence from Spain.'
  },
  {
    id: 'agricultores',
    title: 'Los agricultores filipinos',
    date: '1890',
    pseudonym: 'Dimasalang',
    topic: 'Economic analysis',
    summary: 'An examination of the plight of Filipino farmers and the economic exploitation they suffered under the colonial system.'
  },
  {
    id: 'malolos-letter',
    title: 'Letter to the Young Women of Malolos',
    date: 'February 17, 1889',
    topic: 'Women\'s education and rights',
    summary: 'Written in Tagalog, this letter praised 20 brave women who petitioned for a night school to study Spanish. Rizal encouraged education for women and their role as mothers raising patriots.'
  },
  {
    id: 'fray-rodriguez',
    title: 'La Vision del Fray Rodriguez',
    date: 'Late February 1889',
    pseudonym: 'Dimas Alang',
    topic: 'Satirical response to friar attacks',
    summary: 'A biting satirical piece responding to friar attacks on Noli Me Tangere, demonstrating Rizal\'s religious knowledge and sharp wit.'
  }
];

export const getArticleById = (id: string): Article | undefined => {
  return articles.find(article => article.id === id);
};
