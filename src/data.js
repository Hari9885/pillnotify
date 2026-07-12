// ---- Medicine catalog (for future search/browse) ----
export const CATALOG = [
  { id: 1, name: 'Metformin 500mg', brand: 'Glycomet', cat: 'Diabetes', price: 48, mrp: 60, rx: true, icon: 'Pill', desc: 'Controls blood sugar in type 2 diabetes. 15 tablets per strip.' },
  { id: 2, name: 'Amlodipine 5mg', brand: 'Amlopres', cat: 'Heart', price: 65, mrp: 80, rx: true, icon: 'HeartPulse', desc: 'Lowers blood pressure. 10 tablets per strip.' },
  { id: 3, name: 'Atorvastatin 10mg', brand: 'Atorva', cat: 'Heart', price: 92, mrp: 110, rx: true, icon: 'Pill', desc: 'Manages cholesterol. 10 tablets per strip.' },
  { id: 4, name: 'Vitamin D3 60K', brand: 'Uprise', cat: 'Vitamins', price: 35, mrp: 42, rx: false, icon: 'Sun', desc: 'Weekly vitamin D supplement. 4 capsules.' },
  { id: 5, name: 'Paracetamol 650mg', brand: 'Dolo', cat: 'Pain Relief', price: 30, mrp: 35, rx: false, icon: 'Thermometer', desc: 'For fever and mild pain. 15 tablets per strip.' }
];

// ---- Known drug interactions ----
export const INTERACTIONS = [
  { a: 'amlodipine', b: 'atorvastatin', level: 'moderate', note: 'Amlodipine can raise atorvastatin levels. Doctors often keep the atorvastatin dose modest. Worth mentioning to your physician.' },
  { a: 'atorvastatin', b: 'metformin', level: 'minor', note: 'Generally safe together. Very rarely may affect blood sugar; routine monitoring is enough.' }
];

// ---- Drug info for the AI assistant ----
export const DRUG_INFO = {
  metformin: { uses: 'Lowers blood sugar in type 2 diabetes by reducing glucose production in the liver.', timing: 'Usually taken with meals.', common: 'Mild nausea early on, which often settles.' },
  amlodipine: { uses: 'Relaxes blood vessels to lower blood pressure.', timing: 'Once daily, same time each day.', common: 'Ankle swelling or flushing in some people.' },
  atorvastatin: { uses: 'Lowers bad LDL cholesterol to reduce long-term heart risk.', timing: 'Often taken in the evening.', common: 'Occasional muscle aches; tell your doctor if they persist.' }
};

// ---- Organ data for the body map ----
export const ORGANS = {
  brain: { title: 'Brain', summary: 'Coordinates memory, movement, mood, and decisions.', link: 'Not highlighted by the sample report, included as anatomy context.', impact: ['Reference only', 'No flagged marker'] },
  heart: { title: 'Heart', summary: 'Pumps blood; closely tied to cholesterol and pressure.', link: 'LDL is in range in this sample, a good sign for heart risk.', impact: ['In range', 'Cardio context'] },
  lungs: { title: 'Lungs', summary: 'Move oxygen into the blood and remove carbon dioxide.', link: 'No lung-related marker is flagged in this sample.', impact: ['Reference only', 'No flagged marker'] },
  kidneys: { title: 'Kidneys', summary: 'Filter waste, balance fluids and vitamin D pathways.', link: 'Low vitamin D creates a weaker educational link here.', impact: ['Secondary signal', '1 related marker'] },
  pancreas: { title: 'Pancreas', summary: 'Regulates blood sugar through insulin.', link: 'Fasting glucose and HbA1c are both elevated, the strongest tie in the sample.', impact: ['Highest priority', '2 markers linked'] }
};

// ---- Vitals for health tracking ----
export const VITALS = [
  { k: 'bp', icon: 'Activity', color: 'oklch(54% 0.14 20)', val: '128', unit: '/82', lbl: 'Blood pressure', trend: 'down', trendTxt: 'good', spark: [128, 132, 126, 130, 124, 128] },
  { k: 'sugar', icon: 'Droplet', color: 'oklch(60% 0.13 55)', val: '142', unit: 'mg/dL', lbl: 'Blood sugar', trend: 'up', trendTxt: 'watch', spark: [110, 118, 125, 130, 138, 142] },
  { k: 'heart', icon: 'Heart', color: 'oklch(55% 0.15 12)', val: '74', unit: 'bpm', lbl: 'Heart rate', trend: 'flat', trendTxt: 'steady', spark: [72, 75, 73, 76, 71, 74] },
  { k: 'spo2', icon: 'Wind', color: 'oklch(56% 0.12 220)', val: '97', unit: '%', lbl: 'SpO2', trend: 'flat', trendTxt: 'normal', spark: [98, 97, 98, 96, 97, 97] },
  { k: 'temp', icon: 'Thermometer', color: 'oklch(60% 0.12 40)', val: '36.7', unit: '°C', lbl: 'Temperature', trend: 'flat', trendTxt: 'normal', spark: [36.6, 36.8, 36.7, 36.9, 36.6, 36.7] },
  { k: 'weight', icon: 'Scale', color: 'oklch(54% 0.10 280)', val: '68.4', unit: 'kg', lbl: 'Weight', trend: 'down', trendTxt: '-1.2kg', spark: [70, 69.6, 69.2, 69, 68.7, 68.4] }
];

// ---- Helpers ----
export const fmtClock = (raw) => {
  const [h, m] = raw.split(':').map(Number);
  const ap = h >= 12 ? 'PM' : 'AM';
  const hh = h % 12 || 12;
  return `${hh}:${String(m).padStart(2, '0')} ${ap}`;
};
