export interface Country {
  code: string; name: string; flag: string; capital: string; region: string;
  area: number; population: number | null;
  languages: string[]; currencies: string[]; borders: string[];
}
export interface Favorite { id: number; code: string; user: string; note: string }
export interface User { name: string }
export type Permission = 'view' | 'favorite';
export type Role = 'guest' | 'user';
export interface Filters { search: string; region: string; language: string; sort: 'name' | 'population' | 'area' }
