import React from 'react';
import styled from 'styled-components';

const ResultsContainer = styled.div`
  margin: 1.5rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-height: 350px;
  overflow-y: auto;
`;

const ResultItem = styled.button`
  display: flex;
  align-items: center;
  gap: 1rem;
  background: #18181b;
  color: #39FF14;
  border: 2px solid #00BFFF;
  border-radius: 1.2rem;
  font-family: inherit;
  font-size: 1.05rem;
  font-weight: bold;
  padding: 0.5rem 1.2rem;
  cursor: pointer;
  transition: background 0.2s, color 0.2s, border 0.2s;
  outline: none;
  box-shadow: 0 0 6px 1px #00BFFF;
  &:hover {
    background: #39FF14;
    color: #18181b;
    border-color: #39FF14;
  }
  background: ${({ selected }) => (selected ? '#00BFFF' : '#18181b')};
  color: ${({ selected }) => (selected ? '#FFEB3B' : '#39FF14')};
`;

const ResultImg = styled.img`
  width: 48px;
  height: 48px;
  object-fit: cover;
  border-radius: 0.7rem;
  border: 2px solid #39FF14;
  background: #fff;
`;

export default function SearchResultsList({ results, onSelect, selectedId }) {
  return (
    <ResultsContainer>
      {results.map(recipe => (
        <ResultItem
          key={recipe.id}
          selected={selectedId === recipe.id}
          onClick={() => onSelect(recipe)}
        >
          <ResultImg src={recipe.image} alt={recipe.title} />
          {recipe.title}
        </ResultItem>
      ))}
    </ResultsContainer>
  );
}
