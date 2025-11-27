
export enum Gender {
  Male = 'Male',
  Female = 'Female',
  Other = 'Other'
}

export enum MBTI {
  INTJ = 'INTJ', INTP = 'INTP', ENTJ = 'ENTJ', ENTP = 'ENTP',
  INFJ = 'INFJ', INFP = 'INFP', ENFJ = 'ENFJ', ENFP = 'ENFP',
  ISTJ = 'ISTJ', ISFJ = 'ISFJ', ESTJ = 'ESTJ', ESFJ = 'ESFJ',
  ISTP = 'ISTP', ISFP = 'ISFP', ESTP = 'ESTP', ESFP = 'ESFP'
}

export enum BloodType {
  A = 'A',
  B = 'B',
  AB = 'AB',
  O = 'O'
}

export type Dimension = 'mbti' | 'zodiac' | 'shengxiao' | 'bloodType' | 'bazi' | 'career';

export interface PersonData {
  name?: string;
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:MM
  gender: Gender | '';
  mbti: MBTI | '';
  bloodType: BloodType | '';
  career: string;
  zodiac: string;
  shengxiao: string;
}

export interface CompatibilityReport {
  overallScore: number;
  summary: string;
  breakdown: {
    zodiac: { score: number; description: string };
    mbti: { score: number; description: string };
    bloodType: { score: number; description: string };
    bazi: { score: number; description: string };
    career: { score: number; description: string };
    shengxiao: { score: number; description: string };
  };
  advice: string;
}

export interface TarotCard {
  id: number;
  name: string;
  imageKeyword: string; // Used to fetch placeholder or describe image
  meaningUpright: string;
  meaningReversed: string;
  isReversed: boolean;
  url?: string; // Optional direct URL for Waite deck
}

export interface TarotReading {
  cards: TarotCard[];
  interpretation: string;
}

// History Types
export interface CompatibilityHistoryItem {
  id: string;
  type: 'compatibility';
  timestamp: number;
  p1: PersonData;
  p2: PersonData;
  dimensions: Dimension[];
  report: CompatibilityReport;
}

export interface TarotHistoryItem {
  id: string;
  type: 'tarot';
  timestamp: number;
  cards: TarotCard[];
  interpretation: string;
}

export type HistoryItem = CompatibilityHistoryItem | TarotHistoryItem;
