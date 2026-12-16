function TagFilterSidebar({ tags, selectedTags, onTagToggle }) {
  return (
        <aside className="tag-filter-sidebar rounded-lg border border-gray-200 bg-white p-4">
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
                            </label>
                        </li>
                    ))}
                </ul>
            </fieldset>
    </aside>
  );
}

export default TagFilterSidebar;
