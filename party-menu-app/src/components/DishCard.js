import React from 'react';

export default function DishCard({ dish, isSelected, onToggleSelect, onViewIngredients }) {
  const img = dish.image || 'https://placehold.co/400x200?text=No+Image';
  return (
    <div className="dish-card">
      <img src={img} alt={dish.name} />
      <div className="dish-name">{dish.name}</div>
      <div className="dish-desc">{dish.description || 'Delicious.'}</div>
      <div className="card-actions">
        <div>
          <button className={'btn '+(isSelected ? '' : '')} onClick={onToggleSelect}>
            {isSelected ? 'Remove' : 'Add'}
          </button>
        </div>
        <div>
          <span className="ingredient-link" onClick={onViewIngredients}>Ingredient</span>
        </div>
      </div>
    </div>
  );
}
