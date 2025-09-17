import React, { useState, forwardRef, useImperativeHandle } from 'react';
import styled from 'styled-components';

const SearchContainer = styled.div`
  margin: 2rem 0 1.5rem 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  position: relative;
  width: 100%;
`;

const SuggestionsBox = styled.ul`
  position: absolute;
  top: -1.5rem;
  left: 50%;
  transform: translateX(-50%) translateY(-100%);
  background: #18181b;
  border: 2px solid #00BFFF;
  border-radius: 1.2rem;
  box-shadow: 0 0 12px 2px #00BFFF;
  list-style: none;
  padding: 0.3rem 0;
  margin: 0;
  min-width: 260px;
  max-height: 220px;
  overflow-y: auto;
  z-index: 20;
`;

const SuggestionItem = styled.li`
  color: #39FF14;
  font-family: inherit;
  font-size: 1.05rem;
  font-weight: bold;
  padding: 0.5rem 1.2rem;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  &:hover {
    background: #39FF14;
    color: #18181b;
  }
  background: ${({ selected }) => (selected ? '#00BFFF' : 'none')};
  color: ${({ selected }) => (selected ? '#FFEB3B' : '#39FF14')};
`;

const SearchInput = styled.input`
  padding: 0.7rem 1.2rem;
  border-radius: 1.5rem;
  border: 2px solid #00BFFF;
  font-size: 1.1rem;
  font-family: inherit;
  outline: none;
  background: #18181b;
  color: #39FF14;
  box-shadow: 0 0 8px 1px #00BFFF;
  transition: border 0.2s;
  margin-bottom: 0.2rem;
  &:focus {
    border-color: #39FF14;
  }
`;

const SearchButton = styled.button`
  padding: 0.7rem 2rem;
  border-radius: 1.5rem;
  border: 2px solid #00BFFF;
  background: #39FF14;
  color: #18181b;
  font-size: 1.1rem;
  font-family: inherit;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 0 8px 1px #00BFFF;
  transition: background 0.2s, color 0.2s, border 0.2s;
  &:hover {
    background: #00BFFF;
    color: #FFEB3B;
    border-color: #39FF14;
  }
`;


const RecipeSearch = forwardRef(function RecipeSearch({ onSearch, loading, localRecipes = [], apiRecipes = [], onSuggestSelect }, ref) {
  const [query, setQuery] = useState("");
  useImperativeHandle(ref, () => ({
    clear: () => setQuery("")
  }), []);

  // Merge and filter both local and API recipes by query
  const allRecipes = [...localRecipes, ...apiRecipes];
  const suggestions = query.length > 0
    ? allRecipes.filter(r => r.title.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <SearchContainer>
      {suggestions.length > 0 && (
        <SuggestionsBox>
          {suggestions.map(r => (
            <SuggestionItem key={r.id + '-' + r.title} onClick={() => onSuggestSelect && onSuggestSelect(r)}>
              {r.title}
            </SuggestionItem>
          ))}
        </SuggestionsBox>
      )}
      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '1rem', justifyContent: 'center', width: '100%' }}>
        <SearchInput
          type="text"
          placeholder="Search for a recipe (e.g. lasagna)"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && onSearch(query)}
          disabled={loading}
        />
        <SearchButton onClick={() => onSearch(query)} disabled={loading || !query.trim()}>
          {loading ? 'Searching...' : 'Search'}
        </SearchButton>
      </div>
    </SearchContainer>
  );
});

export default RecipeSearch;
