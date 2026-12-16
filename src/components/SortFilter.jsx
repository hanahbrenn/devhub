import { useState } from 'react';

function SortByFilter({
  
  sortBy,
  onSortChange,
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const sortLabels = {
    
    title: 'Alphabetical (A–Z)',
    newest: 'Date added (newest first)',
  };

  return (
    <div className="sort-filter relative w-full max-w-md min-w-sm rounded-lg border border-gray-300 bg-white shadow-sm md:max-w-xs">
      <h3 className="sort-filter-title">
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls="sort-filter-options"
          onClick={() => setIsExpanded((expanded) => !expanded)}
          className="flex w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-3 text-left text-black shadow-sm hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <span>
            <span className="block text-sm text-gray-600">Sort by</span>
            <span className="font-medium">{sortLabels[sortBy]}</span>
          </span>
          <span aria-hidden="true" className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
            ▾
          </span>
        </button>
      </h3>
      {isExpanded && (
        <div
          id="sort-filter-options"
          className="sort-filter-list absolute z-10 mt-2 w-full rounded-lg border border-gray-200 bg-white p-3 shadow-lg"
        >
          <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">Sort resources</p>
          <div className="space-y-1">
           
            <button
              type="button"
              aria-pressed={sortBy === 'title'}
              onClick={() => {
                onSortChange('title');
                setIsExpanded(false);
              }}
              className={`w-full rounded px-3 py-2 text-left text-black hover:bg-gray-100 ${sortBy === 'title' ? 'bg-gray-100 font-semibold' : ''}`}
            >
              Alphabetical (A–Z)
            </button>
              <button
                type="button"
                onClick={() => {
                onSortChange('newest');
                  setIsExpanded(false);
                }}
              aria-pressed={sortBy === 'newest'}
              className={`w-full rounded px-3 py-2 text-left text-black hover:bg-gray-100 ${sortBy === 'newest' ? 'bg-gray-100 font-semibold' : ''}`}
              >
              Date added (newest first)
              </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default SortByFilter;