import type { ChangeEvent } from 'react';
import type { Filters } from '../types';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useCountries, useFavorites } from '../context/contexts';
import CountryCard from '../components/CountryCard';
import { filterCountries } from '../filter';
export default function Home() {
  const { countries, loading, error } = useCountries();
  const favError = useFavorites().error;
  const [f, setF] = useState<Filters>({ search: '', region: '', language: '', sort: 'name' });
  const searchRef = useRef<HTMLInputElement>(null);
  useEffect(() => { if (!loading) searchRef.current?.focus(); }, [loading]);
  const shown = useMemo(() => filterCountries(countries, f), [countries, f]);
  const regions = useMemo(() => [...new Set(countries.map(c => c.region))].sort(), [countries]);
  const languages = useMemo(() => [...new Set(countries.flatMap(c => c.languages))].sort(), [countries]);
  const field = (key: keyof Filters) => ({ value: f[key], onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [key]: e.target.value }) });
  if (loading) return <p role="status">Loading countries…</p>;
  if (error) return <p role="alert">{error}</p>;
  return <>
    <div className="filters">
      <label>Search<input ref={searchRef} {...field('search')} /></label>
      <label>Region<select {...field('region')}><option value="">All</option>{regions.map(r => <option key={r}>{r}</option>)}</select></label>
      <label>Language<select {...field('language')}><option value="">All</option>{languages.map(l => <option key={l}>{l}</option>)}</select></label>
      <label>Sort by<select {...field('sort')}><option value="name">Name</option><option value="population">Population</option><option value="area">Area</option></select></label>
    </div>
    {favError && <p role="alert">{favError}</p>}
    <p role="status">{shown.length ? `${shown.length} countries` : 'No countries match. Change the search or filters.'}</p>
    <div className="grid">{shown.map(c => <CountryCard key={c.code} country={c} />)}</div>
  </>;
}
