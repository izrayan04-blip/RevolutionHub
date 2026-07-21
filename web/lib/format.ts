export const euro = (n: number): string => n.toFixed(2).replace('.', ',') + ' €';

export const accentOf = (cat: string): string => {
  const map: Record<string, string> = {
    streaming: 'cyan', sport: 'blue', musique: 'violet', social: 'magenta', gaming: 'indigo',
  };
  return map[cat] ?? 'cyan';
};

export const badgeClass = (b: string): string => `rh-badge rh-badge-${b}`;
