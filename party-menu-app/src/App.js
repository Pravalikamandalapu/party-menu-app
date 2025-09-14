import React, { useState, useMemo } from 'react';
import Filters from './components/Filters';
import DishList from './components/DishList';
import IngredientPage from './components/IngredientPage';
import { dishes as allDishes } from './data/mockDishes';
import { Routes, Route, useNavigate } from 'react-router-dom';

function App() {
  const categories = ['STARTER','MAIN COURSE','DESSERT','SIDES'];
  const [activeCategory, setActiveCategory] = useState('MAIN COURSE');
  const [searchTerm, setSearchTerm] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [nonVegOnly, setNonVegOnly] = useState(false);
  const [selected, setSelected] = useState([]);
  const navigate = useNavigate();

  const toggleSelect = (id) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev,id]);
  };

  const countsByCategory = useMemo(() => {
    const map = {};
    categories.forEach(c => map[c]=0);
    allDishes.forEach(d => {
      if (selected.includes(d.id)) map[d.mealType] = (map[d.mealType]||0)+1;
    });
    return map;
  }, [selected]);

  const filtered = useMemo(() => {
    return allDishes.filter(d => {
      if (d.mealType !== activeCategory) return false;
      if (searchTerm && !d.name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      if (vegOnly && d.type !== 'VEG') return false;
      if (nonVegOnly && d.type !== 'NON_VEG') return false;
      return true;
    });
  }, [activeCategory, searchTerm, vegOnly, nonVegOnly]);

  return (
    <div className="app-container">
      <h1 className="title">Party Menu Selection</h1>
      <Routes>
        <Route path="/" element={
          <>
            <Filters
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              vegOnly={vegOnly}
              onVegOnlyChange={(v)=>{ setVegOnly(v); if(v) setNonVegOnly(false); }}
              nonVegOnly={nonVegOnly}
              onNonVegOnlyChange={(v)=>{ setNonVegOnly(v); if(v) setVegOnly(false); }}
              countsByCategory={countsByCategory}
            />
            <DishList
              dishes={filtered}
              onToggleSelect={toggleSelect}
              selectedDishes={selected}
              onViewIngredients={(dish)=>navigate(`/ingredient/${dish.id}`)}
            />
            <div className="summary-bar">
              <div>
                {categories.map(c => (
                  <span key={c} className="summary-pill">{c}: {countsByCategory[c]||0}</span>
                ))}
              </div>
              <div className="summary-right">
                <strong>Total: {selected.length}</strong>
                <button className="continue-btn" onClick={()=>alert('Continue pressed (no navigation implemented)')}>Continue</button>
              </div>
            </div>
          </>
        }/>
        <Route path="/ingredient/:id" element={<IngredientPage dishes={allDishes} onBack={()=>navigate(-1)} />} />
      </Routes>
    </div>
  );
}

export default App;
