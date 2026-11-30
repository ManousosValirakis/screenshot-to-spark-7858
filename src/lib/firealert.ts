export type ScenarioId = 'normal' | 'possible' | 'official';
export const scenarios = {
  normal: { temperature: 28, humidity: 48, smoke: false, title: 'Κανονικές συνθήκες', status: 'Χαμηλός κίνδυνος', short: 'Όλα είναι καλά', message: 'Δεν ανιχνεύτηκε καπνός. Οι συνθήκες στην περιοχή σας είναι κανονικές.', label: 'Κανονική λειτουργία', tone: 'safe' },
  possible: { temperature: 39, humidity: 19, smoke: true, title: 'Πιθανή πυρκαγιά', status: 'Αυξημένος κίνδυνος', short: 'Ανίχνευση καπνού', message: 'Οι αισθητήρες ανίχνευσαν καπνό. Η ένδειξη δεν έχει επιβεβαιωθεί από τις αρχές.', label: 'Μη επιβεβαιωμένη ένδειξη αισθητήρων', tone: 'warning' },
  official: { temperature: 39, humidity: 19, smoke: true, title: 'Επίσημη προειδοποίηση', status: 'Υψηλός κίνδυνος', short: 'Προειδοποίηση έκτακτης ανάγκης', message: 'Φανταστική επίσημη προειδοποίηση: πυρκαγιά στην περιοχή. Ακολουθήστε τις οδηγίες προστασίας.', label: 'Φανταστική επίσημη προειδοποίηση · Προσομοίωση', tone: 'danger' },
} as const;
export const stations = [
  { id: 1, name: 'Περβόλια', description: 'Δασική ζώνη Περβολίων', lat: 35.474, lng: 23.982, code: 'FA–01' },
  { id: 2, name: 'Μουρνιές', description: 'Νότια Μουρνιών', lat: 35.477, lng: 24.020, code: 'FA–02' },
  { id: 3, name: 'Νεροκούρου', description: 'Πλαγιά Νεροκούρου', lat: 35.468, lng: 24.045, code: 'FA–03' },
] as const;
export function getMeasurements(scenario: ScenarioId) {
  const { temperature, humidity, smoke } = scenarios[scenario];
  return { temperature, humidity, smoke };
}
