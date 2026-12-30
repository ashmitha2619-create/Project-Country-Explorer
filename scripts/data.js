import fs from 'node:fs';
const read = p => JSON.parse(fs.readFileSync(new URL('../node_modules/' + p, import.meta.url)));
const pop = new Map(read('country-json/src/country-by-population.json').map(x => [x.country, +x.population || null]));
const out = read('world-countries/countries.json').map(c => ({
  code: c.cca3, name: c.name.common, flag: `https://flagcdn.com/w320/${c.cca2.toLowerCase()}.png`,
  capital: c.capital?.[0] || 'None', region: c.region, area: c.area,
  population: pop.get(c.name.common) ?? null,
  languages: Object.values(c.languages || {}), currencies: Object.values(c.currencies || {}).map(x => x.name),
  borders: c.borders || []
}));
fs.writeFileSync(new URL('../public/countries.json', import.meta.url), JSON.stringify(out));
console.log(out.length, 'countries,', out.filter(c => c.population).length, 'with population');
