export const COMPANY_COLOR_OPTIONS = [
  { label: 'Licht & Reclame', value: 'licht-reclame', color: '#1480C3' },
  { label: 'Xieoe', value: 'xieoe', color: '#EA6611' },
  { label: 'Reclamespecialisten', value: 'reclamespecialisten', color: '#E31480' },
  { label: 'Bergslot en TVE Sport', value: 'bergslot-tve-sport', color: '#E00F1A' },
  { label: 'TVE Reclameproducties', value: 'tve-reclameproducties', color: '#B69C38' },
  { label: 'Forty Five', value: 'forty-five', color: '#1C468E' },
  { label: 'Expocare', value: 'expocare', color: '#7F1C5F' },
  { label: 'Guyiday', value: 'guyiday', color: '#D4531D' },
  { label: 'Van Doren', value: 'van-doren', color: '#FF785A' },
] as const

export const COMPANY_COLORS = Object.fromEntries(
  COMPANY_COLOR_OPTIONS.map(({ color, value }) => [value, color]),
) as Record<string, string>
