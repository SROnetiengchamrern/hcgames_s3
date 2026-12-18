// Each design owns header, nav, footer, home, and the game lobby.
// Account pages are not listed here — they always use the shared account layout.
// header: bar | split | compact
// nav:    side | rail | top
// footer: columns | bar | links
// home:   slides | rows | mosaic
// game:   lobby | grid | banners | list
export const DESIGNS = {
  design1: { id: 'design1', header: 'bar', nav: 'side', footer: 'columns', home: 'slides', game: 'grid', accent: '#3b82f6', accent2: '#93c5fd', sidebar: '#0f172a', bg: '#0b1220', text: '#f4f6fb', ink: '#0c1220' },
  design2: { id: 'design2', header: 'bar', nav: 'rail', footer: 'bar', home: 'rows', game: 'grid', accent: '#f97316', accent2: '#fdba74', sidebar: '#1c1410', bg: '#120e0c', text: '#f8f1ea', ink: '#2a1408' },
  design3: { id: 'design3', header: 'split', nav: 'side', footer: 'links', home: 'rows', game: 'grid', accent: '#e11d48', accent2: '#fecdd3', sidebar: '#be123c', bg: '#f4f6fb', text: '#1b2433', ink: '#fff' },
  design4: { id: 'design4', header: 'compact', nav: 'top', footer: 'columns', home: 'mosaic', game: 'list', accent: '#22c55e', accent2: '#bbf7d0', sidebar: '#052e16', bg: '#07140d', text: '#f3fbf6', ink: '#052e16' },
  design5: { id: 'design5', header: 'bar', nav: 'side', footer: 'bar', home: 'slides', game: 'banners', accent: '#a855f7', accent2: '#e9d5ff', sidebar: '#2e1064', bg: '#12081f', text: '#f6f0ff', ink: '#2e1064' },
  design6: { id: 'design6', header: 'split', nav: 'rail', footer: 'columns', home: 'mosaic', game: 'grid', accent: '#f59e0b', accent2: '#fde68a', sidebar: '#451a03', bg: '#1a1208', text: '#fff7e8', ink: '#451a03' },
  design7: { id: 'design7', header: 'compact', nav: 'side', footer: 'links', home: 'rows', game: 'banners', accent: '#14b8a6', accent2: '#99f6e4', sidebar: '#042f2e', bg: '#071413', text: '#f0fdfa', ink: '#042f2e' },
  design8: { id: 'design8', header: 'bar', nav: 'top', footer: 'bar', home: 'slides', game: 'list', accent: '#ec4899', accent2: '#fbcfe8', sidebar: '#500724', bg: '#1a0a12', text: '#fff1f6', ink: '#500724' },
  design9: { id: 'design9', header: 'split', nav: 'side', footer: 'columns', home: 'mosaic', game: 'grid', accent: '#6366f1', accent2: '#c7d2fe', sidebar: '#1e1b4b', bg: '#0c0a1d', text: '#eef2ff', ink: '#1e1b4b' },
  design10: { id: 'design10', header: 'compact', nav: 'rail', footer: 'bar', home: 'slides', game: 'grid', accent: '#e11d48', accent2: '#fecdd3', sidebar: '#e11d48', bg: '#ffffff', text: '#1b2433', ink: '#ffffff' },
  design11: { id: 'design11', header: 'bar', nav: 'side', footer: 'links', home: 'rows', game: 'list', accent: '#84cc16', accent2: '#d9f99d', sidebar: '#1a2e05', bg: '#101806', text: '#f7fee7', ink: '#1a2e05' },
  design12: { id: 'design12', header: 'split', nav: 'top', footer: 'columns', home: 'slides', game: 'banners', accent: '#dc2626', accent2: '#fecaca', sidebar: '#450a0a', bg: '#160808', text: '#fef2f2', ink: '#450a0a' },
  design13: { id: 'design13', header: 'compact', nav: 'side', footer: 'bar', home: 'mosaic', game: 'grid', accent: '#8b5cf6', accent2: '#ddd6fe', sidebar: '#2e1065', bg: '#11081c', text: '#f5f3ff', ink: '#2e1065' },
  design14: { id: 'design14', header: 'bar', nav: 'rail', footer: 'links', home: 'rows', game: 'banners', accent: '#06b6d4', accent2: '#a5f3fc', sidebar: '#083344', bg: '#061318', text: '#ecfeff', ink: '#083344' },
  design15: { id: 'design15', header: 'bar', nav: 'side', footer: 'columns', home: 'slides', game: 'lobby', accent: '#f5c542', accent2: '#ffe08a', sidebar: '#171b24', bg: '#0c0e13', text: '#f4f6fb', ink: '#2a2108' },
};

export function getDesign(id) {
  return DESIGNS[id] || DESIGNS.design15;
}
