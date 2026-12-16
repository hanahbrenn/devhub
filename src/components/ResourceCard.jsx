function ResourceCard({ resource }) {
  return (
    <article className="resource-card">
        <div className="resource-card-header">
            <a href={resource.url} target="_blank" rel="noopener noreferrer">
                <span className="resource-card-title text-xl font-bold">{resource.title}</span>
            </a>
            <p className="resource-card-category">{resource.category}</p>
        </div>
        <div className="resource-card-body">
            <p className="resource-card-date">Date Added: {resource.dateAdded}</p>
            <a href={resource.url} target="_blank" rel="noopener noreferrer" className="resource-card-link">Visit Resource</a>
            <ul className="resource-card-tags flex flex-row flex-wrap gap-2 mt-2">
                {resource.tags.map((tag) => (
                    <li key={tag} className="resource-card-tag bg-gray-200 px-2 py-1 rounded-full text-sm text-black">
                        {tag}
                    </li>
                ))}
            </ul>
        </div>
        <div className="resource-card-footer">
            Pin
        </div>
    </article>
  );
}





export default ResourceCard;