import { useId, useMemo, useState } from 'react';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Popover from '@mui/material/Popover';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Slider from '@mui/material/Slider';
import { MdArrowDropDown, MdTune } from 'react-icons/md';
import { useExploreSearch } from '../../context/ExploreSearchContext';
import { countActiveFilters, DEFAULT_FILTERS } from '../../lib/exploreFilters';
import { formatDuration, formatPrice } from '../../lib/format';

const STOPS_OPTIONS = [
  { value: null, label: 'Any number of stops' },
  { value: 0, label: 'Non-stop only' },
  { value: 1, label: '1 stop or fewer' },
  { value: 2, label: '2 stops or fewer' },
];

const PRICE_STEP = 10000;
const DURATION_STEP = 30;

// A rounded button that opens its children in a popover.
function FilterChip({ label, title, icon, active, disabled, children }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const popoverId = useId();
  const isOpen = Boolean(anchorEl);

  return (
    <>
      <button
        type='button'
        disabled={disabled}
        aria-haspopup='dialog'
        aria-expanded={isOpen}
        aria-controls={isOpen ? popoverId : undefined}
        onClick={(event) => setAnchorEl(event.currentTarget)}
        className={`flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors disabled:opacity-50 ${
          active
            ? 'border-accent bg-accent-bg text-accent'
            : 'border-line-strong text-ink enabled:hover:bg-surface-hover'
        }`}>
        {icon}
        {label}
        <MdArrowDropDown className='text-lg' />
      </button>

      <Popover
        id={popoverId}
        open={isOpen}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        slotProps={{ paper: { role: 'dialog', 'aria-label': title } }}>
        <div className='w-80 max-w-full space-y-4 p-4'>{children}</div>
      </Popover>
    </>
  );
}

function FilterSection({ title, children }) {
  return (
    <section>
      <h3 className='mb-1 text-sm font-medium text-ink'>{title}</h3>
      {children}
    </section>
  );
}

function MaxSlider({ label, range, step, value, onChange, format }) {
  const [min, max] = range;
  const current = Math.min(max, Math.max(min, value ?? max));

  return (
    <div className='px-2'>
      <p className='text-sm text-ink-muted'>
        {value === null ? 'Any' : `Up to ${format(current)}`}
      </p>
      <Slider
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={current}
        getAriaValueText={format}
        // All the way right means "no limit"
        onChange={(_event, next) => onChange(next >= max ? null : next)}
      />
    </div>
  );
}

// [lowest, highest], rounded outwards to whole steps
function getRange(values, step) {
  return [
    Math.floor(Math.min(...values) / step) * step,
    Math.ceil(Math.max(...values) / step) * step,
  ];
}

export default function ExploreFilters() {
  const { from, destinations, filters, setFilters } = useExploreSearch();
  const activeCount = countActiveFilters(filters);
  const disabled = !from || destinations.length === 0;

  // The choices come from the full list, not the filtered one. Otherwise
  // ticking one airline would make all the others disappear.
  const { airlines, priceRange, durationRange, currency } = useMemo(() => {
    if (destinations.length === 0) {
      return { airlines: [], priceRange: [0, 0], durationRange: [0, 0], currency: 'NGN' };
    }
    return {
      airlines: [...new Set(destinations.map((item) => item.airline))].sort(),
      priceRange: getRange(destinations.map((item) => item.price.amount), PRICE_STEP),
      durationRange: getRange(destinations.map((item) => item.duration), DURATION_STEP),
      currency: destinations[0].price.currency,
    };
  }, [destinations]);

  const formatAmount = (amount) => formatPrice({ amount, currency }, 'code');

  // Copies the current filters and changes one of them
  function update(changes) {
    setFilters((current) => ({ ...current, ...changes }));
  }

  function toggleAirline(airline) {
    setFilters((current) => ({
      ...current,
      airlines: current.airlines.includes(airline)
        ? current.airlines.filter((item) => item !== airline)
        : [...current.airlines, airline],
    }));
  }

  const stopsSection = (
    <FilterSection title='Stops'>
      <RadioGroup
        aria-label='Stops'
        value={String(filters.maxStops)}
        onChange={(_event, value) =>
          update({ maxStops: value === 'null' ? null : Number(value) })
        }>
        {STOPS_OPTIONS.map((option) => (
          <FormControlLabel
            key={String(option.value)}
            value={String(option.value)}
            control={<Radio size='small' />}
            label={option.label}
          />
        ))}
      </RadioGroup>
    </FilterSection>
  );

  const priceSection = (
    <FilterSection title='Price'>
      <MaxSlider
        label='Maximum price'
        range={priceRange}
        step={PRICE_STEP}
        value={filters.maxPrice}
        onChange={(maxPrice) => update({ maxPrice })}
        format={formatAmount}
      />
    </FilterSection>
  );

  const airlinesSection = (
    <FilterSection title='Airlines'>
      <div className='flex max-h-60 flex-col overflow-y-auto'>
        {airlines.map((airline) => (
          <FormControlLabel
            key={airline}
            control={
              <Checkbox
                size='small'
                checked={filters.airlines.includes(airline)}
                onChange={() => toggleAirline(airline)}
              />
            }
            label={airline}
          />
        ))}
      </div>
    </FilterSection>
  );

  const durationSection = (
    <FilterSection title='Duration'>
      <MaxSlider
        label='Maximum duration'
        range={durationRange}
        step={DURATION_STEP}
        value={filters.maxDuration}
        onChange={(maxDuration) => update({ maxDuration })}
        format={formatDuration}
      />
    </FilterSection>
  );

  const stopsLabel =
    filters.maxStops === null
      ? 'Stops'
      : STOPS_OPTIONS.find((option) => option.value === filters.maxStops).label;
  const airlinesLabel =
    filters.airlines.length > 1
      ? `${filters.airlines.length} airlines`
      : (filters.airlines[0] ?? 'Airlines');

  return (
    <div
      role='group'
      aria-label='Filters'
      className='-mx-7 flex shrink-0 gap-2 overflow-x-auto border-y border-line px-7 py-3 [scrollbar-width:none]'>
      <FilterChip
        label={activeCount > 0 ? `All filters (${activeCount})` : 'All filters'}
        title='All filters'
        icon={<MdTune className='text-lg' />}
        active={activeCount > 0}
        disabled={disabled}>
        {stopsSection}
        {priceSection}
        {airlinesSection}
        {durationSection}
        <div className='flex justify-end'>
          <Button
            size='small'
            disabled={activeCount === 0}
            onClick={() => setFilters(DEFAULT_FILTERS)}>
            Clear filters
          </Button>
        </div>
      </FilterChip>
      <FilterChip
        label={stopsLabel}
        title='Stops'
        active={filters.maxStops !== null}
        disabled={disabled}>
        {stopsSection}
      </FilterChip>
      <FilterChip
        label={
          filters.maxPrice === null
            ? 'Price'
            : `Up to ${formatAmount(filters.maxPrice)}`
        }
        title='Price'
        active={filters.maxPrice !== null}
        disabled={disabled}>
        {priceSection}
      </FilterChip>
      <FilterChip
        label={airlinesLabel}
        title='Airlines'
        active={filters.airlines.length > 0}
        disabled={disabled}>
        {airlinesSection}
      </FilterChip>
      <FilterChip
        label={
          filters.maxDuration === null
            ? 'Duration'
            : `Under ${formatDuration(filters.maxDuration)}`
        }
        title='Duration'
        active={filters.maxDuration !== null}
        disabled={disabled}>
        {durationSection}
      </FilterChip>
    </div>
  );
}
