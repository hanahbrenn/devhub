import { useState } from 'react';

function CategoryFilter({
  categories,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const sortLabels = {
    category: `Category · ${selectedCategory}`,
    title: 'Alphabetical (A–Z)',
    newest: 'Date added (newest first)',
  };

  return (
    <div className="category-filter relative w-full max-w-md min-w-sm rounded-lg border border-gray-300 bg-white shadow-sm md:max-w-xs">
      <h3 className="category-filter-title">
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls="category-filter-options"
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
          id="category-filter-options"
          className="category-filter-list absolute z-10 mt-2 w-full rounded-lg border border-gray-200 bg-white p-3 shadow-lg"
        >
          <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">Sort resources</p>
          <div className="space-y-1">
            <button
              type="button"
              aria-pressed={sortBy === 'category'}
              onClick={() => onSortChange('category')}
              className={`w-full rounded px-3 py-2 text-left text-black hover:bg-gray-100 ${sortBy === 'category' ? 'bg-gray-100 font-semibold' : ''}`}
            >
              Category
            </button>
            {sortBy === 'category' && (
              <ul className="category-filter-categories ml-3 border-l border-gray-200 pl-2">
                {categories.map((category) => (
                  <li key={category} className="category-filter-item">
                    <button
                      type="button"
                      aria-pressed={selectedCategory === category}
                      onClick={() => {
                        onCategoryChange(category);
                        setIsExpanded(false);
                      }}
                      className={`category-filter-button w-full rounded px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 ${selectedCategory === category ? 'font-semibold text-blue-700' : ''}`}
                    >
                      {category === 'All' ? 'All categories' : category}
                    </button>
                  </li>
                ))}
              </ul>
            )}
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

export default CategoryFilter;