import type { FormEvent } from 'react';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth, useCountries, useFavorites } from '../context/contexts';
import CountryCard from '../components/CountryCard';

export function Detail() {
  const { code } = useParams();
  const { countries, loading } = useCountries();
  const c = countries.find(x => x.code === code);
  const favError = useFavorites().error;
  if (loading) return <p>Loading…</p>;
  if (!c) return <p>No country has the code {code}.</p>;
  return <div className="detail"><CountryCard country={c} /><div>
    {favError && <p role="alert">{favError}</p>}
    <p>Languages: {c.languages.join(', ') || 'None'}</p>
    <p>Currencies: {c.currencies.join(', ') || 'None'}</p>
    <p>Area: {c.area.toLocaleString()} km²</p>
    <p><a href={`https://earth.google.com/web/search/${encodeURIComponent(c.name)}`} target="_blank" rel="noreferrer">View on Google Earth</a></p>
    <h3>Borders</h3>
    <p className="filters">{c.borders.length ? c.borders.map(b => <Link key={b} to={`/country/${b}`}>{countries.find(x => x.code === b)?.name ?? b}</Link>) : 'No land borders'}</p>
  </div></div>;
}

export function Compare() {
  const { countries } = useCountries();
  const [picked, setPicked] = useState(['', '']);
  return <div className="compare">{picked.map((code, i) => {
    const c = countries.find(x => x.code === code);
    return <section key={i}><label>Country {i + 1}<select value={code} onChange={e => setPicked(picked.map((p, j) => j === i ? e.target.value : p))}>
      <option value="">Choose</option>{countries.map(x => <option key={x.code} value={x.code}>{x.name}</option>)}</select></label>
      {c && <><CountryCard country={c} /><p>Area: {c.area.toLocaleString()} km²</p></>}</section>;
  })}</div>;
}

export function Favorites() {
  const { list, error, update, remove } = useFavorites();
  const { countries } = useCountries();
  if (error) return <p role="alert">{error}</p>;
  if (!list.length) return <p>No favourites yet. <Link to="/">Pick a country</Link>.</p>;
  return <ul>{list.map(f => <li key={f.id}>
    <form className="filters" onSubmit={e => { e.preventDefault(); update({ ...f, note: String(new FormData(e.currentTarget).get('note')).trim() }); }}>
      <Link to={`/country/${f.code}`}>{countries.find(c => c.code === f.code)?.name ?? f.code}</Link>
      <label>Note<input name="note" defaultValue={f.note} maxLength={100} /></label>
      <button>Save note</button><button type="button" onClick={() => remove(f.id)}>Remove</button>
    </form></li>)}</ul>;
}

export function Login() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const value = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return setError('Enter a valid email address.');
    login(value); navigate('/');
  };
  return <form onSubmit={submit} noValidate className="filters"><label>Email<input type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} /></label><button>Log in</button>{error && <p role="alert">{error}</p>}</form>;
}
