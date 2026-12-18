'use client';

import { useState } from 'react';
import ResourceCard from './ResourceCard';
import SearchBar from './SearchBar';
import CategoryFilter from './CategoryFilter';
import SortByFilter from './SortFilter';
import TagFilterSidebar from './TagFilterSidebar';
import { resources } from '../data/resources';

export const ResourceLibrary = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('title');
  const [selectedTags, setSelectedTags] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState(() => new Set());
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const tags = [...new Set(resources.flatMap((resource) => resource.tags))];
  const filteredResources = resources.filter((resource) =>
    resource.title.toLowerCase().includes(searchTerm.trim().toLowerCase()) && 
    (selectedCategory === 'All' || resource.category === selectedCategory) &&
    (selectedTags.length === 0 || selectedTags.some((tag) => resource.tags.includes(tag))) &&
    (!showFavoritesOnly || favoriteIds.has(resource.id))
  ).sort((first, second) => {
    if (sortBy === 'title') {
      return first.title.localeCompare(second.title);
    }

    if (sortBy === 'newest') {
      return new Date(second.dateAdded) - new Date(first.dateAdded);
    }

    return first.title.localeCompare(second.title);
  });

  const toggleTag = (tag) => {
    setSelectedTags((currentTags) =>
      currentTags.includes(tag)
        ? currentTags.filter((selectedTag) => selectedTag !== tag)
        : [...currentTags, tag],
    );
  };

  const toggleFavorite = (resourceId) => {
    setFavoriteIds((currentFavoriteIds) => {
      const nextFavoriteIds = new Set(currentFavoriteIds);

      if (nextFavoriteIds.has(resourceId)) {
        nextFavoriteIds.delete(resourceId);
      } else {
        nextFavoriteIds.add(resourceId);
      }

      return nextFavoriteIds;
    });
  };

  return (
    <div>
        <div className="resource-library-header px-6">
            <SearchBar searchTerm={searchTerm} onSearchTermChange={setSearchTerm} />
            
        </div>
        <div className="resource-library-layout flex flex-col gap-6 px-6 py-4 bg-purple-50 md:flex-row">
          <TagFilterSidebar
            tags={tags}
            selectedTags={selectedTags}
            onTagToggle={toggleTag}
            showFavoritesOnly={showFavoritesOnly}
            onShowFavoritesChange={setShowFavoritesOnly}
          />
          <div className="resource-library min-w-0 flex-1">
            <div className="resource-library-content-header flex flex-row items-center justify-between mb-4">
                <div className="library-header-left flex flex-col justify-center align-center w-lg">
                    <h2 className="text-2xl font-bold text-black">Resource Library</h2>
                    <p className="mb-4 text-gray-600" aria-live="polite">
                    {filteredResources.length} matching {filteredResources.length === 1 ? 'resource' : 'resources'}
                    </p>
                </div>
                <div className="library-header-right flex flex-row gap-2">
                    <CategoryFilter 
                    categories={['All', ...new Set(resources.map((r) => r.category))]} 
                    selectedCategory={selectedCategory} 
                    onCategoryChange={setSelectedCategory} 
                    sortBy={sortBy}
                    onSortChange={setSortBy}
                    />
                        <SortByFilter 
                    categories={['All', ...new Set(resources.map((r) => r.category))]} 
                    selectedCategory={selectedCategory} 
                    onCategoryChange={setSelectedCategory} 
                    sortBy={sortBy}
                    onSortChange={setSortBy}
                    />
                </div>
            </div>
            <ul className="resource-list flex flex-row flex-wrap gap-4">
                {filteredResources.map((resource) => (
                <li key={resource.id} className="resource-item bg-white p-4 rounded shadow-md text-black">
                    <ResourceCard
                      resource={resource}
                      isFavorite={favoriteIds.has(resource.id)}
                      onToggleFavorite={() => toggleFavorite(resource.id)}
                    />
                </li>
                ))}
            </ul>
            {filteredResources.length === 0 && (
            <p className="text-gray-600">No resources match your search.</p>
            )}
            </div>
        </div>
    </div>
  );
}