import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { MdFlightTakeoff, MdHistory } from 'react-icons/md';
import useAsync from '../../hooks/useAsync';
import useRecentAirports from '../../hooks/useRecentAirports';
import { searchAirports } from '../../services/flightService';

// Shown before the user has any recent searches
const SUGGESTED_CODES = ['LOS', 'ABV', 'LHR', 'DXB', 'ACC', 'JFK'];

const loadAirports = () => searchAirports();

const matchTyped = createFilterOptions({
  stringify: (airport) =>
    `${airport.city} ${airport.code} ${airport.name} ${airport.country}`,
});

export default function AirportInput({
  label,
  value,
  onChange,
  excludeCode,
  error,
  inputRef,
}) {
  const { data, status } = useAsync(loadAirports);
  const options = data ?? (value ? [value] : []);
  const { recentCodes, addRecent, refreshRecent } = useRecentAirports();

  // Typing searches every airport. An empty box shows recent searches,
  // or our suggestions if there aren't any yet.
  function filterOptions(airports, state) {
    if (state.inputValue.trim()) return matchTyped(airports, state);

    const pick = (codes) =>
      codes
        .filter((code) => code !== excludeCode)
        .map((code) => airports.find((airport) => airport.code === code))
        .filter(Boolean);
    const recent = pick(recentCodes);
    return recent.length > 0 ? recent : pick(SUGGESTED_CODES);
  }

  function handleChange(_event, airport) {
    if (airport) addRecent(airport.code);
    onChange(airport);
  }

  return (
    <Autocomplete
      fullWidth
      openOnFocus
      forcePopupIcon={false}
      // The list can be wider than a narrow input, so airport names fit
      slotProps={{ popper: { placement: 'bottom-start', sx: { minWidth: 300 } } }}
      onOpen={refreshRecent}
      options={options}
      loading={status === 'loading'}
      value={value}
      onChange={handleChange}
      filterOptions={filterOptions}
      getOptionLabel={(airport) => `${airport.city} (${airport.code})`}
      getOptionDisabled={(airport) => airport.code === excludeCode}
      isOptionEqualToValue={(option, selected) => option.code === selected.code}
      renderOption={({ key, ...props }, airport) => {
        const Icon = recentCodes.includes(airport.code)
          ? MdHistory
          : MdFlightTakeoff;
        return (
          <li key={key} {...props}>
            <span className='flex items-center gap-3'>
              <Icon className='shrink-0 text-lg text-ink-muted' />
              <span>
                <span className='block text-sm text-ink'>
                  {airport.city} ({airport.code})
                </span>
                <span className='block text-xs text-ink-muted'>
                  {airport.name}, {airport.country}
                </span>
              </span>
            </span>
          </li>
        );
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          inputRef={inputRef}
          label={label}
          error={Boolean(error)}
          helperText={error}
        />
      )}
    />
  );
}
