import { Routes, Route, NavLink, Link } from 'react-router-dom';
import { useAuth, useTheme } from './context/contexts';
import { Can, ProtectedRoute } from './components/access';
import Home from './pages/Home';
import { Detail, Compare, Favorites, Login } from './pages/Other';

export default function App() {
  const { user, logout } = useAuth();
  const { toggle } = useTheme();
  return <>
    <header><Link to="/" className="brand">Country Explorer</Link>
      <nav><NavLink to="/compare">Compare</NavLink>
        <Can do="favorite"><NavLink to="/favorites">Favourites</NavLink></Can>
        {user ? <button onClick={logout}>Log out {user.name}</button> : <NavLink to="/login">Log in</NavLink>}
        <button onClick={toggle}>Change theme</button></nav></header>
    <main><Routes>
      <Route path="/" element={<Home />} />
      <Route path="/country/:code" element={<Detail />} />
      <Route path="/compare" element={<Compare />} />
      <Route path="/favorites" element={<ProtectedRoute permission="favorite"><Favorites /></ProtectedRoute>} />
      <Route path="/login" element={<Login />} />
      <Route path="*" element={<p>Page not found. <Link to="/">See all countries</Link></p>} />
    </Routes></main>
  </>;
}
