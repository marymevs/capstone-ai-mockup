import React from 'react';

const pantryItems = [
  { name: 'Chicken breast', amount: '2 lb', zone: 'Protein', freshness: 82 },
  { name: 'Spinach', amount: '1 bag', zone: 'Produce', freshness: 47 },
  { name: 'Greek yogurt', amount: '3 cups', zone: 'Fridge', freshness: 68 },
  { name: 'Quinoa', amount: '28 oz', zone: 'Dry Goods', freshness: 96 },
  { name: 'Avocado', amount: '4 whole', zone: 'Produce', freshness: 61 }
];

const savedRecipes = [
  {
    title: 'Ginger Garlic Sheet-Pan Salmon',
    source: 'Instagram',
    dietMatch: ['Keto', 'Gut Health'],
    cookTime: '25 min'
  },
  {
    title: 'Crunchy Cauliflower Taco Bowls',
    source: 'TikTok',
    dietMatch: ['Paleo'],
    cookTime: '30 min'
  },
  {
    title: 'High-Protein Lemon Chickpea Pasta',
    source: 'Food Blog',
    dietMatch: ['Custom: Tracy Piper'],
    cookTime: '20 min'
  }
];

const dietProfiles = [
  {
    name: 'Keto',
    focus: 'Low net carbs, higher fats, stable glucose support',
    accent: 'keto'
  },
  {
    name: 'Paleo',
    focus: 'Whole foods, no processed grains, anti-inflammatory bias',
    accent: 'paleo'
  },
  {
    name: 'Gut Health',
    focus: 'Fiber diversity, prebiotic foods, fermented rotation',
    accent: 'gut'
  },
  {
    name: 'Tracy Piper (Custom)',
    focus: 'Cycle-based macros, low FODMAP weekdays, refeed Saturdays',
    accent: 'custom'
  }
];

const nutrients = [
  { label: 'Protein', value: '124g', goal: '150g', ratio: 0.83 },
  { label: 'Net Carbs', value: '36g', goal: '45g', ratio: 0.8 },
  { label: 'Fiber', value: '24g', goal: '30g', ratio: 0.8 },
  { label: 'Omega-3', value: '2.1g', goal: '2.5g', ratio: 0.84 },
  { label: 'Magnesium', value: '295mg', goal: '350mg', ratio: 0.84 },
  { label: 'Potassium', value: '3,470mg', goal: '4,700mg', ratio: 0.73 }
];

const aiSuggestions = [
  {
    name: 'Crispy Salmon Power Bowl',
    score: 96,
    macros: '46P / 14C / 31F',
    why: 'Uses 4 pantry items and fits Keto + Gut Health profile.'
  },
  {
    name: 'Roasted Veggie Quinoa Skillet',
    score: 89,
    macros: '24P / 42C / 19F',
    why: 'Great fiber boost while using produce expiring in 2 days.'
  }
];

function App() {
  return (
    <div className="app-shell">
      <div className="bg-orb orb-one" aria-hidden="true" />
      <div className="bg-orb orb-two" aria-hidden="true" />

      <header className="app-header panel lift-in">
        <div>
          <p className="eyebrow">PantryPilot</p>
          <h1>Cook from what you already have</h1>
          <p className="subtitle">
            Track pantry stock, saved recipes, diet protocols, and nutrient precision in one AI-assisted hub.
          </p>
        </div>
        <button className="primary-btn">Ask AI for Tonight&apos;s Meal</button>
      </header>

      <section className="stats-grid">
        <article className="panel stat-card stagger">
          <p>Pantry Coverage</p>
          <h3>78%</h3>
          <span>12 meals possible with current inventory</span>
        </article>
        <article className="panel stat-card stagger">
          <p>Saved Recipes</p>
          <h3>143</h3>
          <span>41 are matched to ingredients on hand</span>
        </article>
        <article className="panel stat-card stagger">
          <p>Diet Alignment</p>
          <h3>91%</h3>
          <span>Keto + Paleo + Custom filters enabled</span>
        </article>
        <article className="panel stat-card stagger">
          <p>Nutrient Completeness</p>
          <h3>84%</h3>
          <span>5 micronutrients below target this week</span>
        </article>
      </section>

      <main className="main-grid">
        <section className="panel pantry-card stagger">
          <div className="section-head">
            <h2>Pantry Inventory</h2>
            <button className="ghost-btn">+ Add Item</button>
          </div>
          <ul className="pantry-list">
            {pantryItems.map((item) => (
              <li key={item.name}>
                <div>
                  <h4>{item.name}</h4>
                  <p>
                    {item.amount} • {item.zone}
                  </p>
                </div>
                <div className="freshness-pill">Freshness {item.freshness}%</div>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel recipes-card stagger">
          <div className="section-head">
            <h2>Saved Recipe Inbox</h2>
            <button className="ghost-btn">Import Link</button>
          </div>
          <div className="recipe-cards">
            {savedRecipes.map((recipe) => (
              <article key={recipe.title} className="recipe-row">
                <div>
                  <h4>{recipe.title}</h4>
                  <p>
                    {recipe.source} • {recipe.cookTime}
                  </p>
                </div>
                <div className="tag-wrap">
                  {recipe.dietMatch.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="panel diet-card stagger">
          <div className="section-head">
            <h2>Diet Profiles</h2>
            <button className="ghost-btn">Manage</button>
          </div>
          <div className="diet-grid">
            {dietProfiles.map((diet) => (
              <article key={diet.name} className={`diet-tile ${diet.accent}`}>
                <h4>{diet.name}</h4>
                <p>{diet.focus}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="panel nutrients-card stagger">
          <div className="section-head">
            <h2>Granular Nutrients</h2>
            <button className="ghost-btn">View Daily Log</button>
          </div>
          <div className="nutrient-list">
            {nutrients.map((nutrient) => (
              <article key={nutrient.label}>
                <div className="nutrient-line">
                  <h4>{nutrient.label}</h4>
                  <p>
                    {nutrient.value} / {nutrient.goal}
                  </p>
                </div>
                <div className="meter">
                  <span style={{ width: `${nutrient.ratio * 100}%` }} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="panel ai-card stagger">
          <div className="section-head">
            <h2>AI Recipe Studio</h2>
            <button className="ghost-btn">Regenerate</button>
          </div>
          <div className="ai-prompt">
            <p className="prompt-label">Prompt</p>
            <p>
              Build a 30-minute dinner from my pantry that matches Keto + Gut Health, avoids sesame, and fills magnesium gap.
            </p>
          </div>
          <div className="ai-results">
            {aiSuggestions.map((suggestion) => (
              <article key={suggestion.name} className="ai-suggestion">
                <div>
                  <h4>{suggestion.name}</h4>
                  <p>{suggestion.why}</p>
                </div>
                <div className="score-box">
                  <span>{suggestion.score}%</span>
                  <small>Match</small>
                  <small>{suggestion.macros}</small>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
