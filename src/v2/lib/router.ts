import { useEffect, useState } from 'react';

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned === '' ? '/' : `${cleaned}/`;
}

export function useRouter() {
  const [path, setPath] = useState<string>(() => normalizePath(window.location.pathname));

  useEffect(() => {
    if (path === '/industries/') {
      window.history.replaceState({}, '', '/solutions/' + window.location.search + '#industries');
      setPath('/solutions/');
    } else if (path === '/solutions/' && window.location.hash === '#industries') {
      document.getElementById('industries')?.scrollIntoView();
    }
  }, [path]);

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (to: string) => {
    if (to.startsWith('http://') || to.startsWith('https://') || to.startsWith('mailto:')) {
      window.open(to, '_blank', 'noopener,noreferrer');
      return;
    }
    const destination = /^\/industries\/?(#.*)?$/.test(to) ? '/solutions/#industries' : to;
    const [targetPath, hash] = destination.split('#');
    const normalized = normalizePath(targetPath || '/');
    const finalUrl = hash ? `${normalized}#${hash}` : normalized;

    if (normalized !== path || hash) {
      window.history.pushState({}, '', finalUrl);
      setPath(normalized);
    }

    if (hash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'auto' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return { path, navigate };
}
