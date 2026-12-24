import { MdFlight } from 'react-icons/md';

const COLOURS = [
  'from-sky-700 to-slate-800',
  'from-rose-800 to-slate-800',
  'from-indigo-700 to-slate-800',
  'from-teal-700 to-slate-800',
  'from-violet-800 to-slate-800',
  'from-emerald-800 to-slate-800',
  'from-amber-800 to-slate-800',
];

// The same airport code always gets the same colour.
function colourFor(code) {
  const total = [...code].reduce((sum, letter) => sum + letter.charCodeAt(0), 0);
  return COLOURS[total % COLOURS.length];
}

// Stands in for a city photo on the cards and the destination header.
// When you have photos, this is the only file to change.
export default function DestinationArt({ code, className = '' }) {
  return (
    <div
      aria-hidden='true'
      className={`relative overflow-hidden bg-gradient-to-br ${colourFor(code)} ${className}`}>
      <MdFlight className='absolute -right-3 -top-3 rotate-45 text-8xl text-white/10' />
    </div>
  );
}
