import type { Country, Filters } from './types';
export function filterCountries(list: Country[], { search = '', region = '', language = '', sort = 'name' }: Partial<Filters>): Country[] {
  return list
    .filter(c => c.name.toLowerCase().includes(search.trim().toLowerCase())
      && (!region || c.region === region) && (!language || c.languages.includes(language)))
    .sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : (b[sort] ?? 0) - (a[sort] ?? 0));
}
