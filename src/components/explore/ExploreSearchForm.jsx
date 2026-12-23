import { useExploreSearch } from '../../context/ExploreSearchContext';
import { MdEast, MdSyncAlt } from 'react-icons/md';
import Dropdown from '../ui/Dropdown';
import PassengerSelect from '../search/PassengerSelect';
import AirportInput from '../search/AirportInput';
import { TRIP_TYPES, CABINS } from '../search/SearchForm';
import ExploreDatePicker from './ExploreDatePicker';

export default function ExploreSearchForm() {
  const {
    trip,
    setTrip,
    cabin,
    setCabin,
    passengers,
    setPassengers,
    from,
    setFrom,
    to,
    setTo,
    dates,
    setDates,
  } = useExploreSearch();

  const tripIcon = trip === 'round' ? <MdSyncAlt /> : <MdEast />;
  console.log('Form rendered');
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
            excludeCode={to?.code}
          />

          <AirportInput
            label='Where to?'
            value={to}
            onChange={setTo}
            excludeCode={from?.code}
          />
        </div>
        <ExploreDatePicker value={dates} trip={trip} onChange={setDates} />
      </div>
    </div>
  );
}
