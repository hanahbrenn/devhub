'use client';

import { useState } from 'react';
import ResourceCard from './ResourceCard';
import SearchBar from './SearchBar';
import CategoryFilter from './CategoryFilter';
import TagFilterSidebar from './TagFilterSidebar';
import { resources } from '../data/resources';

export const ResourceLibrary = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');  
  const [selectedTags, setSelectedTags] = useState([]);
  const tags = [...new Set(resources.flatMap((resource) => resource.tags))];
  const filteredResources = resources.filter((resource) =>
    resource.title.toLowerCase().includes(searchTerm.trim().toLowerCase()) && 
    (selectedCategory === 'All' || resource.category === selectedCategory) &&
    (selectedTags.length === 0 || selectedTags.some((tag) => resource.tags.includes(tag)))
  );

  const toggleTag = (tag) => {
    setSelectedTags((currentTags) =>
      currentTags.includes(tag)
        ? currentTags.filter((selectedTag) => selectedTag !== tag)
        : [...currentTags, tag],
    );
  };

  return (
    <div>
        <div className="resource-library-header px-6 mb-4">
            <SearchBar searchTerm={searchTerm} onSearchTermChange={setSearchTerm} />
            
        </div>
        <div className="resource-library-layout flex flex-col gap-6 px-6 md:flex-row">
          <TagFilterSidebar tags={tags} selectedTags={selectedTags} onTagToggle={toggleTag} />
          <div className="resource-library min-w-0 flex-1">
            <div className="resource-library-content-header flex flex-row items-center justify-between mb-4">
                <div className="library-header-left">
                    <h2 className="text-2xl font-bold mb-4 text-black">Resource Library</h2>
                    <p className="mb-4 text-gray-600" aria-live="polite">
                    {filteredResources.length} matching {filteredResources.length === 1 ? 'resource' : 'resources'}
                    </p>
                </div>
                <div className="library-header-right">
                    <CategoryFilter 
                    categories={['All', ...new Set(resources.map((r) => r.category))]} 
                    selectedCategory={selectedCategory} 
                    onCategoryChange={setSelectedCategory} 
                    />
                </div>
            </div>
            <ul className="resource-list flex flex-row flex-wrap gap-4">
                {filteredResources.map((resource) => (
                <li key={resource.id} className="resource-item bg-white p-4 rounded shadow-md text-black">
                    <ResourceCard resource={resource} />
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