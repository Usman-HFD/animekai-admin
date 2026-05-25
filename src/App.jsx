import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import AnimeList from './pages/anime/AnimeList';
import AddAnime from './pages/anime/AddAnime';
import Episodes from './pages/Episodes';
import Genres from './pages/Genres';
import Producers from './pages/Producers';
import Studios from './pages/Studios';
import Users from './pages/Users';
import Comments from './pages/Comments';
import Reports from './pages/Reports';
import Requests from './pages/Requests';
import Contact from './pages/Contact';
import Schedule from './pages/Schedule';
import ImportJobs from './pages/ImportJobs';
import Media from './pages/Media';
import Activity from './pages/Activity';
import SEO from './pages/seo/SEO';
import Settings from './pages/settings/Settings';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="/anime" element={<AnimeList />} />
            <Route path="/anime/add" element={<AddAnime />} />
            <Route path="/anime/edit/:id" element={<AddAnime />} />
            <Route path="/episodes" element={<Episodes />} />
            <Route path="/genres" element={<Genres />} />
            <Route path="/producers" element={<Producers />} />
            <Route path="/studios" element={<Studios />} />
            <Route path="/users" element={<Users />} />
            <Route path="/comments" element={<Comments />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/requests" element={<Requests />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/import-jobs" element={<ImportJobs />} />
            <Route path="/media" element={<Media />} />
            <Route path="/activity" element={<Activity />} />
            <Route path="/seo/*" element={<SEO />} />
            <Route path="/settings/*" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
