import { useEffect, useState } from 'react';
import Navigation from '../sections/Navigation';
import Footer from '../sections/Footer';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface PageLayoutProps {
  children: React.ReactNode;
}

export default function PageLayout({ children }: PageLayoutProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('webcolift-theme');
    if (saved === 'dark') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else if (saved === 'light') {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('webcolift-theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('webcolift-theme', 'light');
      }
      return next;
    });
  };

  useScrollReveal();

  return (
    <div className="min-h-screen bg-[#F4F4F5] dark:bg-[#0C0C0B]">
      <Navigation isDark={isDark} toggleTheme={toggleTheme} />
      <main>
        {children}
      </main>
      <Footer />
    </div>
  );
}
