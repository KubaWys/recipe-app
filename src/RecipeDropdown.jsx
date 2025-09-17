import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';

const DropdownContainer = styled.div`
  margin: 2rem 0 1.5rem 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
`;

const DropdownButton = styled.button`
  background: #18181b;
  color: #39FF14;
  border: 2px solid #00BFFF;
  border-radius: 1.5rem;
  font-family: inherit;
  font-size: 1.2rem;
  font-weight: bold;
  padding: 0.7rem 2.5rem;
  box-shadow: 0 0 10px 2px #00BFFF;
  cursor: pointer;
  transition: background 0.2s, color 0.2s, transform 0.2s;
  outline: none;
  display: flex;
  align-items: center;
  gap: 0.7em;
  &:hover {
    background: #39FF14;
    color: #18181b;
    transform: scale(1.07) rotate(-2deg);
    box-shadow: 0 0 20px 4px #39FF14;
  }
`;

const DropdownList = styled.ul`
  background: #18181b;
  border: 2px solid #00BFFF;
  border-radius: 1.5rem;
  box-shadow: 0 0 10px 2px #00BFFF;
  margin: 0 0 0 0;
  padding: 0.5rem 0;
  list-style: none;
  min-width: 260px;
  z-index: 10;
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%) translateY(-0.5rem);
`;

const DropdownListItem = styled.li`
  color: #39FF14;
  font-family: inherit;
  font-size: 1.1rem;
  font-weight: bold;
  padding: 0.6rem 1.5rem;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  &:hover {
    background: #39FF14;
    color: #18181b;
  }
  background: ${({ selected }) => (selected ? '#00BFFF' : 'none')};
  color: ${({ selected }) => (selected ? '#FFEB3B' : '#39FF14')};
`;

const Caret = styled.span`
  display: inline-block;
  margin-left: 0.5em;
  font-size: 1.2em;
  color: #00BFFF;
  transition: transform 0.2s;
  transform: ${({ open }) => (open ? 'rotate(180deg)' : 'rotate(0deg)')};
`;


export default function RecipeDropdown({ recipes, onSelect, selectedId }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const selectedRecipe = recipes.find((r) => r.id === selectedId);

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  return (
    <DropdownContainer ref={containerRef}>
      <DropdownButton onClick={() => setOpen((o) => !o)}>
        {selectedRecipe ? selectedRecipe.title : 'Select a Recipe'}
        <Caret open={open}>▼</Caret>
      </DropdownButton>
      {open && (
        <DropdownList>
          {recipes.map((recipe) => (
            <DropdownListItem
              key={recipe.id}
              selected={selectedId === recipe.id}
              onClick={() => {
                onSelect(recipe.id);
                setOpen(false);
              }}
            >
              {recipe.title}
            </DropdownListItem>
          ))}
        </DropdownList>
      )}
    </DropdownContainer>
  );
}
