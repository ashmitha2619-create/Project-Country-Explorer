import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react';
import type { Country, Favorite, Permission, Role, User } from '../types';
import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001', timeout: 5000 });
export const permissions: Record<Role, Permission[]> = { guest: ['view'], user: ['view', 'favorite'] };

function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try { return JSON.parse(localStorage.getItem(key) ?? 'null') ?? initial; } catch { return initial; }
  });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(value)); }, [key, value]);
  return [value, setValue] as const;
}

interface AuthValue { user: User | null; role: Role; login: (name: string) => void; logout: () => void }
interface DataValue { countries: Country[]; loading: boolean; error: string }
interface FavValue { list: Favorite[]; error: string; add: (code: string) => void; update: (item: Favorite) => void; remove: (id: number) => void }
type Action = { type: 'load'; items: Favorite[] } | { type: 'add' | 'update'; item: Favorite } | { type: 'remove'; id: number };

const Auth = createContext({} as AuthValue), Theme = createContext({} as { toggle: () => void }),
  Data = createContext({} as DataValue), Favs = createContext({} as FavValue);
export const useAuth = () => useContext(Auth);
export const useTheme = () => useContext(Theme);
export const useCountries = () => useContext(Data);
export const useFavorites = () => useContext(Favs);

function reducer(list: Favorite[], a: Action): Favorite[] {
  switch (a.type) {
    case 'load': return a.items;
    case 'add': return [...list, a.item];
    case 'update': return list.map(f => f.id === a.item.id ? a.item : f);
    case 'remove': return list.filter(f => f.id !== a.id);
    default: return list;
  }
}

export function Providers({ children }: { children: ReactNode }) {
  const [user, setUser] = useLocalStorage<User | null>('user', null);
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  const [data, setData] = useState<DataValue>({ countries: [], loading: true, error: '' });
  const [list, dispatch] = useReducer(reducer, [] as Favorite[]);
  const [error, setError] = useState('');

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  useEffect(() => {
    const c = new AbortController();
    fetch('/countries.json', { signal: c.signal })
      .then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then((countries: Country[]) => setData({ countries, loading: false, error: '' }))
      .catch(e => { if (e.name !== 'AbortError') setData({ countries: [], loading: false, error: 'Could not load countries. Run npm run data, then reload.' }); });
    return () => c.abort();
  }, []);

  const run = useCallback(async (task: () => Promise<void>) => {
    try { setError(''); await task(); }
    catch { setError('Could not reach the favourites server. Start it with npm run api.'); }
  }, []);
  useEffect(() => {
    dispatch({ type: 'load', items: [] });
    if (user) run(async () => dispatch({ type: 'load', items: (await api.get<Favorite[]>('/favorites', { params: { user: user.name } })).data }));
  }, [user, run]);

  const favorites = useMemo(() => ({
    list, error,
    add: (code: string) => run(async () => dispatch({ type: 'add', item: (await api.post<Favorite>('/favorites', { code, user: user!.name, note: '' })).data })),
    update: (item: Favorite) => run(async () => dispatch({ type: 'update', item: (await api.put<Favorite>(`/favorites/${item.id}`, item)).data })),
    remove: (id: number) => run(async () => { await api.delete(`/favorites/${id}`); dispatch({ type: 'remove', id }); })
  }), [list, error, user, run]);

  const auth: AuthValue = { user, role: user ? 'user' : 'guest', login: (name: string) => setUser({ name }), logout: () => setUser(null) };
  return <Auth.Provider value={auth}><Theme.Provider value={{ toggle: () => setTheme(t => t === 'light' ? 'dark' : 'light') }}>
    <Data.Provider value={data}><Favs.Provider value={favorites}>{children}</Favs.Provider></Data.Provider>
  </Theme.Provider></Auth.Provider>;
}
