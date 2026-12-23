export const DEPARTURE_CITIES = ['LOS', 'ABV', 'PHC', 'KAN'];

// departIn and nights keep the demo dates in the future.
export const DEALS = [
  { from: 'LOS', to: 'ABV', departIn: 21, nights: 7, stops: 0, price: 198000 },
  { from: 'LOS', to: 'ENU', departIn: 12, nights: 3, stops: 0, price: 260500 },
  { from: 'LOS', to: 'PHC', departIn: 30, nights: 5, stops: 0, price: 180000 },
  { from: 'ABV', to: 'LOS', departIn: 18, nights: 4, stops: 0, price: 192000 },
  { from: 'ABV', to: 'PHC', departIn: 25, nights: 6, stops: 0, price: 215000 },
  { from: 'ABV', to: 'KAN', departIn: 14, nights: 3, stops: 0, price: 146000 },
  { from: 'PHC', to: 'LOS', departIn: 16, nights: 5, stops: 0, price: 176000 },
  { from: 'PHC', to: 'ABV', departIn: 28, nights: 4, stops: 0, price: 209000 },
  { from: 'PHC', to: 'ACC', departIn: 35, nights: 7, stops: 1, price: 430000 },
  { from: 'KAN', to: 'ABV', departIn: 10, nights: 3, stops: 0, price: 151000 },
  { from: 'KAN', to: 'LOS', departIn: 22, nights: 5, stops: 0, price: 224000 },
  { from: 'KAN', to: 'DXB', departIn: 40, nights: 7, stops: 1, price: 985000 },
];

export const POPULAR_DESTINATIONS = [
  { to: 'LHR', departIn: 45, nights: 10, price: 1450000 },
  { to: 'HND', departIn: 60, nights: 12, price: 2380000 },
  { to: 'JFK', departIn: 50, nights: 10, price: 1820000 },
  { to: 'IAD', departIn: 55, nights: 10, price: 1760000 },
  { to: 'CDG', departIn: 42, nights: 8, price: 1390000 },
  { to: 'MXP', departIn: 48, nights: 8, price: 1420000 },
  { to: 'DXB', departIn: 35, nights: 7, price: 910000 },
];
