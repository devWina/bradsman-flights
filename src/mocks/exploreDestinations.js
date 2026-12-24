// Demo data for the Explore page, most popular first.
// price: economy round trip in naira. duration: one way, in minutes.
// These are made-up values for flights from Lagos. flightService.js adjusts
// them by distance when you fly from another city.
export const EXPLORE_DESTINATIONS = [
  { to: 'LHR', price: 1450000, stops: 0, duration: 400, airline: 'Air Peace' },
  { to: 'DXB', price: 910000, stops: 0, duration: 465, airline: 'Emirates' },
  { to: 'ACC', price: 385000, stops: 0, duration: 65, airline: 'Africa World Airlines' },
  { to: 'JFK', price: 1820000, stops: 1, duration: 1020, airline: 'Delta' },
  { to: 'CDG', price: 1390000, stops: 0, duration: 390, airline: 'Air France' },
  { to: 'ABV', price: 198000, stops: 0, duration: 75, airline: 'Air Peace' },
  { to: 'IST', price: 1180000, stops: 0, duration: 425, airline: 'Turkish Airlines' },
  { to: 'JNB', price: 890000, stops: 0, duration: 355, airline: 'South African Airways' },
  { to: 'YYZ', price: 2050000, stops: 1, duration: 1095, airline: 'KLM' },
  { to: 'NBO', price: 760000, stops: 0, duration: 320, airline: 'Kenya Airways' },
  { to: 'CAI', price: 820000, stops: 0, duration: 335, airline: 'EgyptAir' },
  { to: 'DOH', price: 1090000, stops: 0, duration: 440, airline: 'Qatar Airways' },
  { to: 'KGL', price: 640000, stops: 0, duration: 265, airline: 'RwandAir' },
  { to: 'MAD', price: 1260000, stops: 1, duration: 560, airline: 'Royal Air Maroc' },
  { to: 'AMS', price: 1410000, stops: 0, duration: 405, airline: 'KLM' },
  { to: 'CPT', price: 1080000, stops: 1, duration: 660, airline: 'South African Airways' },
  { to: 'IAD', price: 1760000, stops: 1, duration: 1050, airline: 'Ethiopian Airlines' },
  { to: 'MXP', price: 1420000, stops: 1, duration: 590, airline: 'Lufthansa' },
  { to: 'ADD', price: 690000, stops: 0, duration: 300, airline: 'Ethiopian Airlines' },
  { to: 'HND', price: 2380000, stops: 2, duration: 1520, airline: 'Qatar Airways' },
  { to: 'LOS', price: 192000, stops: 0, duration: 75, airline: 'Ibom Air' },
  { to: 'PHC', price: 180000, stops: 0, duration: 70, airline: 'Ibom Air' },
  { to: 'ENU', price: 260500, stops: 0, duration: 65, airline: 'United Nigeria' },
  { to: 'KAN', price: 224000, stops: 0, duration: 95, airline: 'Max Air' },
];
