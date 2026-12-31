import type { Country } from './types';
import { expect, test } from 'vitest';
import { filterCountries } from './filter';
const list = [{ name: 'India', region: 'Asia', languages: ['Hindi'], area: 3 }, { name: 'France', region: 'Europe', languages: ['French'], area: 1 }] as Country[];
test('searches by name', () => expect(filterCountries(list, { search: 'ind' })).toHaveLength(1));
test('sorts by area', () => expect(filterCountries(list, { sort: 'area' })[0].name).toBe('India'));
