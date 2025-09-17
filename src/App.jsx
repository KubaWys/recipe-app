import styled, { createGlobalStyle, keyframes } from 'styled-components';
import { useState, useRef } from 'react';
import RecipeDropdown from './RecipeDropdown';
import RecipeCard from './RecipeCard';
import RecipeSearch from './RecipeSearch';
import SearchResultsList from './SearchResultsList';
import recipesData from './recipes.json';
// Rick and Morty themed colors and font
const rickBlue = '#00BFFF';
const mortyYellow = '#FFEB3B';
const portalGreen = '#39FF14';
const darkBg = '#18181b';
const schwiftyFont = "'Get Schwifty', 'Comic Sans MS', 'Comic Sans', cursive";

const portalSpin = keyframes`
  0% { filter: hue-rotate(0deg) blur(0px); transform: scale(1) rotate(0deg); }
  50% { filter: hue-rotate(180deg) blur(2px); transform: scale(1.1) rotate(180deg); }
  100% { filter: hue-rotate(360deg) blur(0px); transform: scale(1) rotate(360deg); }
`;

const GlobalFont = createGlobalStyle`
  @font-face {
    font-family: 'Get Schwifty';
    src: url('/get_schwifty.ttf') format('truetype');
    font-weight: normal;
    font-style: normal;
  }
`;

const AppContainer = styled.div`
  min-height: 100vh;
  width: 100vw;
  background: linear-gradient(135deg, ${darkBg} 60%, ${portalGreen} 100%);
  color: ${mortyYellow};
  font-family: ${schwiftyFont};
  text-align: center;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
`;

const Portal = styled.div`
  margin: 2rem auto 1rem auto;
  width: 180px;
  height: 180px;
  border-radius: 50%;
  background: radial-gradient(circle, ${portalGreen} 60%, ${rickBlue} 100%);
  box-shadow: 0 0 60px 20px ${portalGreen};
  display: flex;
  align-items: center;
  justify-content: center;
  animation: ${portalSpin} 4s linear infinite;
`;

const Title = styled.h1`
  font-size: 3rem;
  margin: 0.5em 0 0.2em 0;
  color: ${rickBlue};
  text-shadow: 0 0 10px ${portalGreen}, 0 0 2px #fff;
  font-family: ${schwiftyFont};
`;

const Subtitle = styled.h2`
  font-size: 1.5rem;
  color: ${mortyYellow};
  margin-bottom: 2rem;
  text-shadow: 0 0 6px #000, 0 0 2px ${portalGreen};
  font-family: ${schwiftyFont};
`;

const RickMortyImg = styled.img`
  width: 120px;
  border-radius: 50%;
  border: 4px solid ${rickBlue};
  box-shadow: 0 0 20px 4px ${portalGreen};
  margin: 0 1rem;
  background: #fff;
`;

const FunnyText = styled.p`
  font-size: 1.2rem;
  color: #fff;
  margin: 2rem 0 0 0;
  text-shadow: 0 0 4px ${rickBlue};
  font-family: ${schwiftyFont};
`;

const Frame = styled.div`
  position: relative;
  margin: 2rem auto;
  padding: 2.5rem 1.5rem 3rem 1.5rem;
  border: 8px double ${portalGreen};
  border-radius: 2.5rem;
  box-shadow: 0 0 40px 10px ${rickBlue}, 0 0 0 10px ${portalGreen} inset;
  background: rgba(24,24,27,0.95);
  width: 90vw;
  max-width: 1200px;
  min-width: 320px;
  z-index: 1;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  justify-content: space-between;
  gap: 2.5rem;
`;

const Sticker = styled.img`
  position: absolute;
  width: 70px;
  height: 70px;
  border-radius: 50%;
  border: 3px solid ${mortyYellow};
  box-shadow: 0 0 12px 2px ${portalGreen};
  background: #fff;
  z-index: 2;
  user-select: none;
  pointer-events: none;
`;

const FUNNY_RECIPES = [
  {
    id: 'funny-1',
    title: "Plutonian Moon Cheese Soufflé",
    mealType: "Dessert",
    serves: 42,
    difficulty: "Quantum Level",
    image: "https://rickandmortyapi.com/api/character/avatar/151.jpeg",
    ingredients: [
      { name: "Plutonian Moon Cheese", amount: "3 lunar wedges" },
      { name: "Dark Matter", amount: "1 pinch (careful!)" },
      { name: "Unicorn Tears", amount: "2 drops" },
      { name: "Anti-gravity powder", amount: "1 tsp" }
    ],
    steps: [
      "Preheat your oven to the temperature of the sun.",
      "Mix cheese, dark matter, and unicorn tears in a zero-gravity chamber.",
      "Sprinkle anti-gravity powder and watch it float.",
      "Bake for 0.0001 seconds. Serve immediately before it phases out of existence."
    ]
  },
  {
    id: 'funny-2',
    title: "Schwifty Schrödinger's Cat Casserole",
    mealType: "Dinner?",
    serves: "Both alive and not",
    difficulty: "Unobservable",
    image: "https://rickandmortyapi.com/api/character/avatar/265.jpeg",
    ingredients: [
      { name: "Quantum Cat", amount: "1 (maybe)" },
      { name: "Uncertainty Sauce", amount: "3 tbsp" },
      { name: "Box", amount: "1 (sealed)" }
    ],
    steps: [
      "Place cat in box with sauce.",
      "Do not open the box.",
      "Serve and ponder the meaning of dinner."
    ]
  },
  {
    id: 'funny-3',
    title: "Pickle Rick's Sentient Pickle Pie",
    mealType: "Snack?",
    serves: 1,
    difficulty: "Existential",
    image: "https://rickandmortyapi.com/api/character/avatar/353.jpeg",
    ingredients: [
      { name: "Sentient Pickle", amount: "1 (screaming)" },
      { name: "Pie Crust", amount: "1" },
      { name: "Portal Fluid", amount: "1 tbsp" }
    ],
    steps: [
      "Negotiate with the pickle.",
      "If successful, place in pie crust.",
      "Pour portal fluid and bake until the pie escapes."
    ]
  },
  {
    id: 'funny-4',
    title: "Interdimensional Cable Nachos",
    mealType: "Snack",
    serves: "Infinite viewers",
    difficulty: "Channel Surfing",
    image: "https://rickandmortyapi.com/api/character/avatar/23.jpeg",
    ingredients: [
      { name: "TV Remote", amount: "1 (universal)" },
      { name: "Nacho Chips", amount: "All you can imagine" },
      { name: "Commercial Cheese", amount: "Endless" }
    ],
    steps: [
      "Arrange chips on remote.",
      "Melt cheese with static electricity.",
      "Eat while flipping through infinite channels."
    ]
  },
  {
    id: 'funny-5',
    title: "Mr. Meeseeks' Impossible Soufflé",
    mealType: "Breakfast",
    serves: "Whoever asks",
    difficulty: "Impossible",
    image: "https://rickandmortyapi.com/api/character/avatar/242.jpeg",
    ingredients: [
      { name: "Meeseeks Box", amount: "1 (press once)" },
      { name: "Eggs", amount: "0 (they don't exist)" },
      { name: "Existential Dread", amount: "A dash" }
    ],
    steps: [
      "Summon a Meeseeks to make the soufflé.",
      "Watch as it fails and disappears.",
      "Serve the empty plate with a side of dread."
    ]
  }
];

function App() {
  // Search state
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [selectedSearchRecipe, setSelectedSearchRecipe] = useState(null);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const searchRef = useRef();
  const [funnyRecipes, setFunnyRecipes] = useState(FUNNY_RECIPES);

  // Search handler
  async function handleSearch(query) {
    setSearchLoading(true);
    setSearchError("");
    setSearchResults([]);
    setSelectedSearchRecipe(null);
    setShowSearchResults(false);
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`);
      const data = await res.json();
      if (!data.meals) {
        setSearchError("No matching recipe found in the multiverse!");
        setSearchResults([]);
      } else {
        setSearchResults(data.meals.map(meal => ({
          id: meal.idMeal,
          title: meal.strMeal,
          mealType: meal.strCategory || "Unknown",
          serves: meal.strArea || "?",
          difficulty: "Unknown",
          image: meal.strMealThumb,
          ingredients: Array.from({length: 20}, (_, i) => ({
            name: meal[`strIngredient${i+1}`],
            amount: meal[`strMeasure${i+1}`]
          })).filter(ing => ing.name && ing.name.trim()),
          steps: meal.strInstructions ? meal.strInstructions.split(/\r?\n/).filter(Boolean) : []
        })));
        setShowSearchResults(true);
      }
    } catch {
      setSearchError("Interdimensional cable error! Try again later.");
    }
    setSearchLoading(false);
  }

  // When a local recipe is selected, clear search selection
  function handleSelectLocalRecipe(id) {
    setSelectedId(id);
    setSelectedSearchRecipe(null);
    setSearchResults([]);
    setSearchError("");
    setShowSearchResults(false);
    if (searchRef.current) searchRef.current.clear();
  }

  // When a search result is selected, show it on the right
  function handleSelectSearchRecipe(recipe) {
    setSelectedSearchRecipe(recipe);
    setSelectedId(null);
    setShowSearchResults(false);
    if (searchRef.current) searchRef.current.clear();
  }
  // Show random funny recipe (one-time use)
  function handleShowMeWhatYouGot() {
    if (funnyRecipes.length === 0) return;
    const idx = Math.floor(Math.random() * funnyRecipes.length);
    const recipe = funnyRecipes[idx];
    setSelectedSearchRecipe(recipe);
    setSelectedId(null);
    setShowSearchResults(false);
    setSearchResults([]);
    setSearchError("");
    setFunnyRecipes(funnyRecipes.filter((_, i) => i !== idx));
    if (searchRef.current) searchRef.current.clear();
  }

  // Rick and Morty character images
  const rickImg = 'https://rickandmortyapi.com/api/character/avatar/1.jpeg';
  const mortyImg = 'https://rickandmortyapi.com/api/character/avatar/2.jpeg';
  const summerImg = 'https://rickandmortyapi.com/api/character/avatar/3.jpeg';
  const bethImg = 'https://rickandmortyapi.com/api/character/avatar/4.jpeg';
  const jerryImg = 'https://rickandmortyapi.com/api/character/avatar/5.jpeg';
  const poopyImg = 'https://rickandmortyapi.com/api/character/avatar/244.jpeg';

  // Recipe state
  const [recipes] = useState(recipesData);
  const [selectedId, setSelectedId] = useState(recipesData[0]?.id || null);

  const selectedRecipe = recipes.find((r) => r.id === selectedId);

  return (
    <>
      <GlobalFont />
      <AppContainer>
        <Frame>
          <div style={{ flex: 1, minWidth: 280 }}>
            <Portal>
              <RickMortyImg src={rickImg} alt="Rick Sanchez" />
              <RickMortyImg src={mortyImg} alt="Morty Smith" />
            </Portal>
            <Title>Rick & Morty Recipe Portal</Title>
            <Subtitle>
              Get Schwifty in the Kitchen!<br />
              <span style={{ fontSize: '1rem', color: portalGreen }}>
                (Dynamic, animated, and totally interdimensional)
              </span>
            </Subtitle>
            <FunnyText>
              "Wubba Lubba Dub Dub!" <br />
              Welcome to the most spectacular, flashy, and funny recipe app in the multiverse.<br />
              <b>Pick a recipe, or search for cosmic cuisine soon!</b>
            </FunnyText>
            <RecipeSearch
              ref={searchRef}
              onSearch={handleSearch}
              loading={searchLoading}
              localRecipes={recipes}
              apiRecipes={searchResults}
              onSuggestSelect={recipe => {
                // If it's a local recipe, select as local; if from API, select as search
                if (recipes.some(r => r.id === recipe.id)) {
                  setSelectedId(recipe.id);
                  setSelectedSearchRecipe(null);
                } else {
                  setSelectedSearchRecipe(recipe);
                  setSelectedId(null);
                }
                setSearchResults([]);
                setSearchError("");
                setShowSearchResults(false);
                if (searchRef.current) searchRef.current.clear();
              }}
            />
            <RecipeDropdown recipes={recipes} onSelect={handleSelectLocalRecipe} selectedId={selectedId} />
            <div style={{ width: '100%', display: 'flex', justifyContent: 'center', margin: '1rem 0 0.5rem 0' }}>
              <button
                style={{
                  background: '#18181b',
                  color: '#FFEB3B',
                  border: '2px solid #00BFFF',
                  borderRadius: '1.5rem',
                  fontFamily: 'inherit',
                  fontSize: '1.2rem',
                  fontWeight: 'bold',
                  padding: '0.7rem 2.5rem',
                  boxShadow: '0 0 10px 2px #00BFFF',
                  cursor: funnyRecipes.length === 0 ? 'not-allowed' : 'pointer',
                  opacity: funnyRecipes.length === 0 ? 0.5 : 1,
                  transition: 'background 0.2s, color 0.2s, transform 0.2s',
                  outline: 'none',
                }}
                onClick={handleShowMeWhatYouGot}
                disabled={funnyRecipes.length === 0}
              >
                Show me what you got
              </button>
            </div>
            {searchError && <div style={{ color: '#FF4F4F', margin: '1rem 0', fontWeight: 'bold' }}>{searchError}</div>}
            {searchResults.length > 0 && showSearchResults && (
              <SearchResultsList
                results={searchResults}
                onSelect={handleSelectSearchRecipe}
                selectedId={selectedSearchRecipe?.id}
              />
            )}
          </div>
          <div style={{ flex: 1, minWidth: 320, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <RecipeCard recipe={selectedSearchRecipe || selectedRecipe} />
          </div>
          <Sticker src={summerImg} alt="Summer Smith" style={{ top: 10, left: 10, transform: 'rotate(-12deg)' }} />
          <Sticker src={bethImg} alt="Beth Smith" style={{ top: 10, right: 10, transform: 'rotate(10deg)' }} />
          <Sticker src={jerryImg} alt="Jerry Smith" style={{ bottom: 10, left: 10, transform: 'rotate(8deg)' }} />
          <Sticker src={poopyImg} alt="Mr. Poopybutthole" style={{ bottom: 10, right: 10, transform: 'rotate(-8deg)' }} />
        </Frame>
      </AppContainer>
    </>
  );
}

export default App;
