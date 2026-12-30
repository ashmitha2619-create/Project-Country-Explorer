export function filterCountries(list, { search = '', region = '', language = '', sort = 'name' }) {
  return list
    .filter(c => c.name.toLowerCase().includes(search.trim().toLowerCase())
      && (!region || c.region === region) && (!language || c.languages.includes(language)))
    .sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : (b[sort] ?? 0) - (a[sort] ?? 0));
}
