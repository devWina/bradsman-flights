import { useNavigate } from 'react-router';
import { useExploreSearch } from '../../context/ExploreSearchContext';
import { MdEast, MdSyncAlt } from 'react-icons/md';
import Dropdown from '../ui/Dropdown';
import PassengerSelect from '../search/PassengerSelect';
import AirportInput from '../search/AirportInput';
import { TRIP_TYPES, CABINS } from '../search/SearchForm';
import ExploreDatePicker from './ExploreDatePicker';

export default function ExploreSearchForm({ fromInputRef }) {
  const navigate = useNavigate();
  const {
    trip,
    setTrip,
    cabin,
    setCabin,
    passengers,
    setPassengers,
    from,
    setFrom,
    dates,
    setDates,
  } = useExploreSearch();

  // The chosen destination lives in the URL (/explore/LHR), not in state,
  // so picking one just opens its page and this field stays empty.
  function handleDestinationChange(airport) {
    if (airport) navigate(`/explore/${airport.code}`);
  }

  const tripIcon = trip === 'round' ? <MdSyncAlt /> : <MdEast />;
  return (
    <div className='py-4'>
      <div>
        <div className='flex items-center gap-1'>
          <Dropdown
            label={'Trip type'}
            icon={tripIcon}
            options={TRIP_TYPES}
            value={trip}
            onChange={setTrip}
          />
          <PassengerSelect value={passengers} onChange={setPassengers} />
        </div>
        <Dropdown
          label='Cabin class'
          options={CABINS}
          value={cabin}
          onChange={setCabin}
        />

        <div className='mt-3 grid grid-cols-2 gap-3'>
          <AirportInput
            label='Where from?'
            value={from}
            onChange={setFrom}
            inputRef={fromInputRef}
          />

          <AirportInput
            label='Where to?'
            value={null}
            onChange={handleDestinationChange}
            excludeCode={from?.code}
          />
        </div>
        <ExploreDatePicker value={dates} trip={trip} onChange={setDates} />
      </div>
    </div>
  );
}
