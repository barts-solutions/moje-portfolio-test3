export type Page = 'about' | 'portfolio' | 'services' | 'contact';

export interface Source {
  uri: string;
  title: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  sources?: Source[];
}

export interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
}