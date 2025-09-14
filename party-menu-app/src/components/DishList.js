import React from 'react';
import DishCard from './DishCard';

export default function DishList({ dishes, onToggleSelect, selectedDishes, onViewIngredients }) {
  if (!dishes || dishes.length===0) return <div style={{padding:20}}>No dishes found.</div>;
  return (
    <div className="dish-list">
      {dishes.map(d=>(
        <DishCard
          key={d.id}
          dish={d}
          isSelected={selectedDishes.includes(d.id)}
          onToggleSelect={()=>onToggleSelect(d.id)}
          onViewIngredients={()=>onViewIngredients(d)}
        />
      ))}
    </div>
  );
}
