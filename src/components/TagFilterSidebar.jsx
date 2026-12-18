import { StarIcon } from "@heroicons/react/24/solid";

function TagFilterSidebar({
    tags,
    selectedTags,
    onTagToggle,
    showFavoritesOnly,
    onShowFavoritesChange,
}) {
  return (
        <aside className="tag-filter-sidebar rounded-lg border border-gray-200 bg-white p-4">
            <ul className="tag-filter-sidebar-header mb-4 flex items-center justify-between">
                <li className="tag-filter-sidebar-favorites mb-4 text-black">
                    <label className="flex cursor-pointer items-center gap-2 text-gray-700" htmlFor="favorites">
                        <input 
                            id="favorites"
                            type="checkbox"
                            checked={showFavoritesOnly}
                            onChange={(event) => onShowFavoritesChange(event.target.checked)}
                            className="h-4 w-4 accent-blue-600"
                        />
                        Show Favorites <StarIcon className={`h-5 w-5 text-yellow-500`} />
                    </label>
                </li>
            </ul>
            <fieldset>
                <legend className="tag-filter-sidebar-title mb-3 text-lg font-semibold text-black">Filter by tag</legend>
                <ul className="tag-filter-sidebar-list space-y-2">
                    {tags.map((tag) => (
                        <li key={tag} className="tag-filter-sidebar-item">
                            <label htmlFor={`tag-${tag}`} className="flex cursor-pointer items-center gap-2 text-gray-700">
                                <input
                                    id={`tag-${tag}`}
                                    type="checkbox"
                                    checked={selectedTags.includes(tag)}
                                    onChange={() => onTagToggle(tag)}
                                    className="h-4 w-4 accent-blue-600"
                                />
                                <span>{tag}</span>
                                <span className="tag-count bg-gray-200 text-gray-600 text-sm font-bold px-2 py-1 rounded-full">
                                    
                                    {(<span className="tag-count-value align-end">{selectedTags.filter((t) => t === tag).length}</span>
                                    )}
                                </span>
                            </label>
                        </li>
                    ))}
                </ul>
            </fieldset>
    </aside>
  );
}

export default TagFilterSidebar;
