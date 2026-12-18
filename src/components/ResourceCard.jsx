import { StarIcon } from '@heroicons/react/24/solid';

function ResourceCard({ resource, isFavorite, onToggleFavorite }) {
  return (
        <article className="resource-card">
        <div className="resource-card-header flex flex-row items-center justify-between gap-4 mb-2">
            <div>
                <a href={resource.url} target="_blank" rel="noopener noreferrer">
                    <span className="resource-card-title text-lg font-bold">{resource.title}</span>
                </a>
                <p className="resource-card-category">{resource.category}</p>
            </div>
            <div>
                <button
                    type="button"
                    onClick={onToggleFavorite}
                    aria-label={isFavorite ? `Remove ${resource.title} from favorites` : `Add ${resource.title} to favorites`}
                    aria-pressed={isFavorite}
                    className="resource-card-fave flex items-center gap-1 rounded border-2 border-gray-100 bg-white px-2 py-2 font-bold text-gray-800 hover:bg-gray-50"
                >
                    <StarIcon className={`h-5 w-5 ${isFavorite ? 'text-yellow-500' : 'text-gray-400'}`} />
                </button>
            </div>
        </div>
        <div className="resource-card-body">
            <p className="resource-card-date">Date Added: {resource.dateAdded}</p>
            <a href={resource.url} target="_blank" rel="noopener noreferrer" className="resource-card-link">Visit Resource</a>
            <ul className="resource-card-tags flex flex-row flex-wrap gap-2 mt-2">
                {resource.tags.map((tag) => (
                    <li key={tag} className="resource-card-tag bg-purple-300 px-2 py-1 rounded text-sm font-bold text-black">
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