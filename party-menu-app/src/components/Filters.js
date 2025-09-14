import React from 'react';

export default function Filters({
  categories, activeCategory, onCategoryChange,
  searchTerm, onSearchChange,
  vegOnly, onVegOnlyChange,
  nonVegOnly, onNonVegOnlyChange,
  countsByCategory
}) {
  return (
    <div className="filters">
      <div className="tabs">
        {categories.map(cat=>(
          <button
            key={cat}
            className={'tab '+(activeCategory===cat ? 'active' : '')}
            onClick={()=>onCategoryChange(cat)}
          >
            {cat} ({countsByCategory[cat]||0})
          </button>
        ))}
      </div>

      <div className="filters-row">
        <input
          className="search"
          placeholder={'Search within '+activeCategory}
          value={searchTerm}
          onChange={e=>onSearchChange(e.target.value)}
        />
        <label className="filter-checkbox">
          <input type="checkbox" checked={vegOnly} onChange={e=>onVegOnlyChange(e.target.checked)} />
          Veg
        </label>
        <label className="filter-checkbox">
          <input type="checkbox" checked={nonVegOnly} onChange={e=>onNonVegOnlyChange(e.target.checked)} />
          Non-Veg
        </label>
      </div>
    </div>
  );
}
