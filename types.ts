
export enum GospelType {
  MATTHEW = 'Matthew',
  MARK = 'Mark',
  LUKE = 'Luke',
  JOHN = 'John'
}

export type Language = 'en' | 'am';

export interface UserProgress {
  chaptersRead: number[];
  quizzesCompleted: number[];
  bookmarks: string[];
  lastVisited: string;
}

export interface Chapter {
  id: number;
  title: Record<Language, string>;
  part: number;
  overview: Record<Language, string[]>;
  objectives: Record<Language, string[]>;
}

export interface GospelPortrait {
  type: GospelType;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  characteristics: Record<Language, string[]>;
  theme: Record<Language, string>;
  keyVerse: string;
  color: string;
  secondaryColor: string;
  symbol: string;
  symbolName: Record<Language, string>;
  sections: {
    title: Record<Language, string>;
    content: Record<Language, string>;
  }[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export type PageState = 
  | 'home' 
  | 'gospel-detail' 
  | 'resources' 
  | 'about' 
  | 'dlf' 
  | 'dashboard' 
  | 'synoptic' 
  | 'quiz' 
  | 'lexicon' 
  | 'timeline';
