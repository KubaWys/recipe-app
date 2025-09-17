import React from 'react';
import styled from 'styled-components';

const ListContainer = styled.div`
  margin: 2rem 0 1.5rem 0;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const RecipeButton = styled.button`
  background: #18181b;
  color: #39FF14;
  border: 2px solid #00BFFF;
  border-radius: 1.5rem;
  font-family: inherit;
  font-size: 1.2rem;
  font-weight: bold;
  margin: 0.5rem 0;
  padding: 0.7rem 2.5rem;
  box-shadow: 0 0 10px 2px #00BFFF;
  cursor: pointer;
  transition: background 0.2s, color 0.2s, transform 0.2s;
  outline: none;
  &:hover {
    background: #39FF14;
    color: #18181b;
    transform: scale(1.07) rotate(-2deg);
    box-shadow: 0 0 20px 4px #39FF14;
  }
`;

export default function RecipeList({ recipes, onSelect, selectedId }) {
  return (
    <ListContainer>
      {recipes.map((recipe) => (
        <RecipeButton
          key={recipe.id}
          onClick={() => onSelect(recipe.id)}
          style={{
            borderColor: selectedId === recipe.id ? '#FFEB3B' : '#00BFFF',
            color: selectedId === recipe.id ? '#FFEB3B' : '#39FF14',
            background: selectedId === recipe.id ? '#00BFFF' : '#18181b',
          }}
        >
          {recipe.title}
        </RecipeButton>
      ))}
    </ListContainer>
  );
}
