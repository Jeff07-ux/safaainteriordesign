import { useState, useEffect, useCallback } from 'react';
import { HomePage } from './components/HomePage';
import { WorkPage } from './components/WorkPage';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';

function parseHashPath(): string {
  const hash = window.location.hash;
  if (!hash || hash === '#' || hash === '#/') return '/';
  const cleaned = hash.startsWith('#') ? hash.slice(1) : hash;
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

export default function App() {
  const [path, setPath] = useState<string>(() => parseHashPath());

  useEffect(() => {
    const handleHashChange = () => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      setPath(parseHashPath());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((nextPath: string) => {
    const normalized = nextPath.startsWith('/') ? nextPath : `/${nextPath}`;
    if (window.location.hash !== `#${normalized}`) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      window.location.hash = `#${normalized}`;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setPath(normalized);
  }, []);

  const renderPage = () => {
    if (path === '/work') {
      return <WorkPage onNavigate={navigate} />;
    }
    if (path.startsWith('/work/')) {
      const slug = path.replace('/work/', '').replace(/\/$/, '');
      return <ProjectDetailPage slug={slug} onNavigate={navigate} />;
    }
    if (path === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (path === '/contact') {
      return <ContactPage onNavigate={navigate} />;
    }
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F3EAE0] text-[#171512]">
      <div className="flex-1">{renderPage()}</div>
      <Footer onNavigate={navigate} />
    </div>
  );
}
