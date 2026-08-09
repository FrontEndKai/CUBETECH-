import React from 'react';

const CategoryFilter = ({ categories, selectedCategory, setSelectedCategory }) => {
  return (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      <button
        className={`btn btn-sm ${
          selectedCategory === 'All' ? 'btn-primary' : 'btn-secondary'
        }`}
        onClick={() => setSelectedCategory('All')}
      >
        All Categories
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          className={`btn btn-sm ${
            selectedCategory === cat.name ? 'btn-primary' : 'btn-secondary'
          }`}
          onClick={() => setSelectedCategory(cat.name)}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
