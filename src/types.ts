/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type LanguageCode = 'ar' | 'ber' | 'fr' | 'en' | 'es' | 'de';

export interface LanguageConfig {
  code: LanguageCode;
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

export interface Monument {
  id: string;
  nameKey: string;
  name: { [key in LanguageCode]: string };
  region: { [key in LanguageCode]: string };
  description: { [key in LanguageCode]: string };
  latitude: number;
  longitude: number;
  imageUrl: string;
  historyText: { [key in LanguageCode]: string };
  arCharacterId: string;
}

export interface ARCharacter {
  id: string;
  name: string;
  title: { [key in LanguageCode]: string };
  era: { [key in LanguageCode]: string };
  narrationSpeech: { [key in LanguageCode]: string };
  avatarUrl: string;
  imageUrl: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'sakin' | 'system';
  text: string;
  timestamp: string;
  isAudio?: boolean;
}

export interface TravelJournalEntry {
  id: string;
  monumentId: string;
  notes: string;
  date: string;
  rating: number;
}

export interface ArtisanProduct {
  id: string;
  title: { [key in LanguageCode]: string };
  artisanName: string;
  wilaya: string;
  priceDZD: number;
  imageUrl: string;
  description: { [key in LanguageCode]: string };
}

export interface QuizQuestion {
  id: string;
  monumentId: string;
  question: { [key in LanguageCode]: string };
  options: { [key in LanguageCode]: string[] };
  correctIndex: number;
  explanation: { [key in LanguageCode]: string };
}
