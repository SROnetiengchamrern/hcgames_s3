import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getDesign } from './catalog';
import { site } from './site';

const DesignContext = createContext(null);
const designSheets = import.meta.glob('../content/*/css/*_uigg.css');
const dirSheets = import.meta.glob('../content/*/css/*_*.css');

function readInitial() {
  const query = new URLSearchParams(window.location.search).get('design');
  return getDesign(query || site.design);
}

function readDir() {
  const query = new URLSearchParams(window.location.search).get('dir');
  return (query || site.dir || '').trim();
}

function loadDesignSheet(id) {
  const load = designSheets[`../content/${id}/css/${id}_uigg.css`];
  if (load) load();
}

function loadDirSheet(id, dir) {
  if (!dir) return;
  const load = dirSheets[`../content/${id}/css/${id}_${dir}.css`];
  if (load) load();
}

const initialDesign = readInitial();
const initialDir = readDir();
loadDesignSheet(initialDesign.id);
loadDirSheet(initialDesign.id, initialDir);

export function DesignProvider({ children }) {
  const [design] = useState(initialDesign);
  const [dir] = useState(initialDir);

  useEffect(() => {
    loadDesignSheet(design.id);
    loadDirSheet(design.id, dir);
    const root = document.documentElement;
    root.dataset.design = design.id;
    if (dir) root.dataset.dir = dir;
    else delete root.dataset.dir;
    root.style.setProperty('--gold', design.accent);
    root.style.setProperty('--gold-2', design.accent2);
    root.style.setProperty('--bg', design.bg);
    root.style.setProperty('--text', design.text);
    root.style.setProperty('--sidebar', design.sidebar);
    root.style.setProperty('--ink', design.ink);
  }, [design, dir]);

  const value = useMemo(() => ({ design, dir }), [design, dir]);
  return <DesignContext.Provider value={value}>{children}</DesignContext.Provider>;
}

export function useDesign() {
  const ctx = useContext(DesignContext);
  if (!ctx) throw new Error('useDesign must be used inside DesignProvider');
  return ctx;
}
