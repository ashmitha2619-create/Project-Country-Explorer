import { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';

export const permissions = { guest: [], user: ['favorite'] };

const AuthContext = createContext();
const ThemeContext = createContext();
const CountriesContext = createContext();
const FavoritesContext = createContext();

export const useAuth = () => useContext(AuthContext);
export const useTheme = () => useContext(ThemeContext);
export const useCountries = () => useContext(CountriesContext);
export const useFavorites = () => useContext(FavoritesContext);

export function Providers({ children }) {
  // Login (saved in the browser, so a refresh keeps you logged in)
  const [name, setName] = useState(() => localStorage.getItem('name') || '');
  const login = n => { localStorage.setItem('name', n); setName(n); };
  const logout = () => { localStorage.removeItem('name'); setName(''); };
  const auth = { user: name ? { name } : null, role: name ? 'user' : 'guest', login, logout };

  // Theme
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);
  const toggle = () => setTheme(t => (t === 'light' ? 'dark' : 'light'));

  // Countries
  const [data, setData] = useState({ countries: [], loading: true, error: '' });
  useEffect(() => {
    axios.get('/countries.json')
      .then(res => setData({ countries: res.data, loading: false, error: '' }))
      .catch(() => setData({ countries: [], loading: false, error: 'Could not load countries. Run npm run data.' }));
  }, []);

  // Favourites (saved in the browser, no server needed)
  const [list, setList] = useState(() => JSON.parse(localStorage.getItem('favorites') || '[]'));
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(list));
  }, [list]);
  const add = code => setList(old => [...old, { id: code, code, note: '' }]);
  const remove = id => setList(old => old.filter(f => f.id !== id));
  const update = fav => setList(old => old.map(f => (f.id === fav.id ? fav : f)));
  const error = '';

  return (
    <AuthContext.Provider value={auth}>
      <ThemeContext.Provider value={{ theme, toggle }}>
        <CountriesContext.Provider value={data}>
          <FavoritesContext.Provider value={{ list, error, add, remove, update }}>
            {children}
          </FavoritesContext.Provider>
        </CountriesContext.Provider>
      </ThemeContext.Provider>
    </AuthContext.Provider>
  );
}
