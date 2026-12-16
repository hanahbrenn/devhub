import { useState } from 'react';

function CategoryFilter({
  categories,
  selectedCategory,
  onCategoryChange,
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="category-filter relative w-full max-w-md min-w-xs rounded-lg border border-gray-300 bg-white shadow-sm md:max-w-xs">
      <h3 className="category-filter-title">
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls="category-filter-options"
          onClick={() => setIsExpanded((expanded) => !expanded)}
          className="flex w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-3 text-left text-black shadow-sm hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <span>
            <span className="block text-sm text-gray-600">Filter by Category</span>
            <span className="font-medium">{selectedCategory === 'All' ? 'All Categories' : selectedCategory}</span>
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
          <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">Choose a category</p>
          <div className="space-y-1">
            <ul className="category-filter-categories">
              {categories.map((category) => (
                <li key={category} className="category-filter-item">
                  <button
                    type="button"
                    aria-pressed={selectedCategory === category}
                    onClick={() => {
                      onCategoryChange(category);
                      setIsExpanded(false);
                    }}
                    className={`category-filter-button w-full rounded px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 ${selectedCategory === category ? 'bg-gray-100 font-semibold text-blue-700' : ''}`}
                  >
                    {category === 'All' ? 'All categories' : category}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default CategoryFilter;