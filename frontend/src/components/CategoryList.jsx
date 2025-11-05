/*
 - CategoryList Component
 - Renders a list of categories as buttons.
 - Highlights the selected category and allows selection changes.
 */
export default function CategoryList({ categories, selected, onSelect }) {
  return (
    <div className="space-y-2">
      {categories.map(cat => (
        <button
          key={cat._id} // Unique key for list rendering
          onClick={() => onSelect(cat._id)} // Update selected category on click
          className={`w-full text-left px-4 py-2 rounded-lg transition-all duration-200 ${
            selected === cat._id
              ? 'bg-orange-500 text-white shadow-md' // Highlight selected category
              : 'bg-gray-50 text-gray-700 hover:bg-orange-50 hover:text-orange-600' // Default & hover styles
          }`}
        >
          {cat.name} {/* Display category name */}
        </button>
      ))}
    </div>
  );
}
