import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { MdFlightTakeoff } from 'react-icons/md';
import useAsync from '../../hooks/useAsync';
import { searchAirports } from '../../services/flightService';

const loadAirports = () => searchAirports();

const filterOptions = createFilterOptions({
  stringify: (airport) => `${airport.city} ${airport.code} ${airport.name} ${airport.country}`,
});

export default function AirportInput({ label, value, onChange, excludeCode, error }) {
  const { data, status } = useAsync(loadAirports);
  const options = data ?? (value ? [value] : []);

  return (
    <Autocomplete
      fullWidth
      options={options}
      loading={status === 'loading'}
      value={value}
      onChange={(_event, airport) => onChange(airport)}
      filterOptions={filterOptions}
      getOptionLabel={(airport) => `${airport.city} (${airport.code})`}
      getOptionDisabled={(airport) => airport.code === excludeCode}
      isOptionEqualToValue={(option, selected) => option.code === selected.code}
      renderOption={({ key, ...props }, airport) => (
        <li key={key} {...props}>
          <span className='flex items-center gap-3'>
            <MdFlightTakeoff className='shrink-0 text-lg text-ink-muted' />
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
      )}
      renderInput={(params) => (
        <TextField {...params} label={label} error={Boolean(error)} helperText={error} />
      )}
    />
  );
}
