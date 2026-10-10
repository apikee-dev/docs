'use client';

import { Moon, Search, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useSearchContext } from 'fumadocs-ui/contexts/search';

export function SearchButton() {
  const { setOpenSearch } = useSearchContext();
  return <button className="search-trigger" onClick={() => setOpenSearch(true)}><Search size={18} aria-hidden="true" /><span>Search the documentation</span><kbd>Ctrl K</kbd></button>;
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return <button className="theme-toggle" aria-label="Toggle color theme" onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}><Moon className="brand-light" size={18} aria-hidden="true" /><Sun className="brand-dark" size={18} aria-hidden="true" /></button>;
}
