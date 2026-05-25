import { createContext, useContext, useState, useEffect } from 'react';
import * as mock from '../data/mockData';

const AppContext = createContext(null);

function load(key, fallback) {
  try {
    const stored = localStorage.getItem('animekai_' + key);
    return stored ? JSON.parse(stored) : fallback;
  } catch { return fallback; }
}

function save(key, value) {
  localStorage.setItem('animekai_' + key, JSON.stringify(value));
}

export function AppProvider({ children }) {
  const [anime, setAnime] = useState(() => load('anime', mock.animeList));
  const [episodes, setEpisodes] = useState(() => load('episodes', mock.episodes));
  const [genres, setGenres] = useState(() => load('genres', mock.genres));
  const [producers, setProducers] = useState(() => load('producers', mock.producers));
  const [studios, setStudios] = useState(() => load('studios', mock.studios));
  const [users] = useState(() => load('users', mock.users));
  const [comments, setComments] = useState(() => load('comments', mock.comments));
  const [reports, setReports] = useState(() => load('reports', mock.reports));
  const [requests, setRequests] = useState(() => load('requests', mock.requests));
  const [contacts, setContacts] = useState(() => load('contacts', mock.contacts));
  const [importJobs, setImportJobs] = useState(() => load('importJobs', mock.importJobs));
  const [mediaFiles, setMediaFiles] = useState(() => load('mediaFiles', mock.mediaFiles));
  const [scheduleEntries, setScheduleEntries] = useState(() => load('schedule', mock.scheduleEntries));
  const [seoSettings, setSeoSettings] = useState(() => load('seo', mock.seoSettings));
  const [siteSettings, setSiteSettings] = useState(() => load('settings', mock.siteSettings));

  useEffect(() => { save('anime', anime); }, [anime]);
  useEffect(() => { save('episodes', episodes); }, [episodes]);
  useEffect(() => { save('genres', genres); }, [genres]);
  useEffect(() => { save('producers', producers); }, [producers]);
  useEffect(() => { save('studios', studios); }, [studios]);
  useEffect(() => { save('comments', comments); }, [comments]);
  useEffect(() => { save('reports', reports); }, [reports]);
  useEffect(() => { save('requests', requests); }, [requests]);
  useEffect(() => { save('contacts', contacts); }, [contacts]);
  useEffect(() => { save('importJobs', importJobs); }, [importJobs]);
  useEffect(() => { save('mediaFiles', mediaFiles); }, [mediaFiles]);
  useEffect(() => { save('schedule', scheduleEntries); }, [scheduleEntries]);
  useEffect(() => { save('seo', seoSettings); }, [seoSettings]);
  useEffect(() => { save('settings', siteSettings); }, [siteSettings]);

  const nextId = (arr) => arr.length ? Math.max(...arr.map(x => x.id)) + 1 : 1;

  return (
    <AppContext.Provider value={{
      anime, setAnime, nextId,
      episodes, setEpisodes,
      genres, setGenres,
      producers, setProducers,
      studios, setStudios,
      users,
      comments, setComments,
      reports, setReports,
      requests, setRequests,
      contacts, setContacts,
      importJobs, setImportJobs,
      mediaFiles, setMediaFiles,
      scheduleEntries, setScheduleEntries,
      seoSettings, setSeoSettings,
      siteSettings, setSiteSettings,
      viewsChartData: mock.viewsChartData,
      topAnime: mock.topAnime,
      recentReports: mock.recentReports,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
