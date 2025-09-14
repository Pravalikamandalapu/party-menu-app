import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function IngredientPage({ dishes }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const dish = dishes.find(d => String(d.id) === String(id));
  if (!dish) return <div style={{padding:20}}>Dish not found</div>;
  // Mock ingredient list if not provided
  const ingredients = dish.ingredients || [
    { name: 'Paneer', quantity: '200g' },
    { name: 'Onion', quantity: '2' },
    { name: 'Tomato', quantity: '1 cup' }
  ];
  return (
    <div className="ingredient-page">
      <button className="back-btn" onClick={()=>navigate(-1)}>Back</button>
      <h2>{dish.name}</h2>
      <p>{dish.description}</p>
      <h3>Ingredients</h3>
      <ul className="ingredient-list">
        {ingredients.map((ing, idx)=>(
          <li key={idx}>{ing.name} — {ing.quantity || '-'}</li>
        ))}
      </ul>
    </div>
  );
}
