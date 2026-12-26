
import { useEffect, useState } from 'react';
import { AppShell } from '@astryxdesign/core/AppShell';

import Nav from './components/Nav';
import Hero from './components/hero/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Credentials from './components/Credentials';
import Contact from './components/Contact';

const valid = ['software', 'ai', 'operations', 'creative'];

function App() {
  const read = () => {
    const p = new URLSearchParams(location.search).get('profile');
    return valid.includes(p) ? p : 'all';
  };

  const [profile, setProfile] = useState(read);

  useEffect(() => {
    const sync = () => setProfile(read());

    addEventListener('popstate', sync);
    return () => removeEventListener('popstate', sync);
  }, []);

  const change = (p) => {
    const url = new URL(location.href);

    if (p === 'all') {
      url.searchParams.delete('profile');
    } else {
      url.searchParams.set('profile', p);
    }

    history.pushState({}, '', url);
    setProfile(p);
    scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AppShell
      height="auto"
      contentPadding={0}
      topNav={<Nav profile={profile} />}
    >
      <div
  className="layout-wrapper relative min-h-screen"
  data-profile={profile}
>
        <Hero profile={profile} onProfileChange={change} />
        <About profile={profile} />
        <Skills profile={profile} />
        <Projects profile={profile} />
        <Credentials profile={profile} />
        <Experience />
        <Contact />

        <footer className="text-center py-8 text-textMuted text-sm border-t border-white/5 mt-10">
          © {new Date().getFullYear()} Avinandan Maity. Built with React.
        </footer>
      </div>
    </AppShell>
  );
}

export default App;
