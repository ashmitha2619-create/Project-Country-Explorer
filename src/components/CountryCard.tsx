import type { Country } from '../types';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/contexts';
import { Can } from './access';
export default function CountryCard({ country: c }: { country: Country }) {
  const { list, add, remove } = useFavorites();
  const fav = list.find(f => f.code === c.code);
  return <article>
    <img src={c.flag} alt={`Flag of ${c.name}`} loading="lazy" />
    <h2><Link to={`/country/${c.code}`}>{c.name}</Link></h2>
    <p>Capital: {c.capital}<br />Region: {c.region}<br />Population: {c.population?.toLocaleString() ?? 'Not available'}</p>
    <Can do="favorite"><button onClick={() => fav ? remove(fav.id) : add(c.code)}>{fav ? 'Remove favourite' : 'Add favourite'}</button></Can>
  </article>;
}
