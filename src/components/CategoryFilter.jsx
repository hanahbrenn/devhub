import { useState } from 'react';

function CategoryFilter({ categories, selectedCategory, onCategoryChange }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="category-filter relative w-full max-w-xs">
      <h3 className="category-filter-title">
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls="category-filter-options"
          onClick={() => setIsExpanded((expanded) => !expanded)}
          className="flex w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-3 text-left text-black shadow-sm hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <span>
            Sort by Category
            <span className="ml-2 text-sm font-normal text-gray-600">{selectedCategory}</span>
          </span>
          <span aria-hidden="true" className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
            ▾
          </span>
        </button>
      </h3>
      {isExpanded && (
        <ul
          id="category-filter-options"
          className="category-filter-list absolute z-10 mt-2 w-full rounded-lg border border-gray-200 bg-white p-2 shadow-lg"
        >
          {categories.map((category) => (
            <li key={category} className="category-filter-item">
              <button
                type="button"
                aria-pressed={selectedCategory === category}
                onClick={() => {
                  onCategoryChange(category);
                  setIsExpanded(false);
                }}
                className={`category-filter-button w-full rounded px-3 py-2 text-left text-black hover:bg-gray-100 ${selectedCategory === category ? 'bg-gray-100 font-semibold' : ''}`}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CategoryFilter;