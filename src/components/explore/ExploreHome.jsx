import { useRef } from 'react';
import { useExploreSearch } from '../../context/ExploreSearchContext';
import DestinationList from './DestinationList';
import ExploreEmptyState from './ExploreEmptyState';
import ExploreFilters from './ExploreFilters';
import ExploreSearchForm from './ExploreSearchForm';

export default function ExploreHome() {
  const { from } = useExploreSearch();

  // Holds the real "Where from?" <input>. ExploreSearchForm passes this ref
  // down to it, and React fills in .current once the input is on the page.
  const fromInputRef = useRef(null);

  function handleGetStarted() {
    fromInputRef.current?.focus();
  }

  return (
    <>
      <ExploreSearchForm fromInputRef={fromInputRef} />
      <ExploreFilters />
      {from ? (
        <DestinationList />
      ) : (
        <ExploreEmptyState onGetStarted={handleGetStarted} />
      )}
    </>
  );
}
