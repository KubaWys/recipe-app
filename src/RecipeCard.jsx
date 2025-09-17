import React from 'react';
import styled from 'styled-components';

const Card = styled.div`
  background: #222831;
  border-radius: 2rem;
  box-shadow: 0 0 30px 8px #00BFFF, 0 0 0 6px #39FF14 inset;
  padding: 2rem 1.5rem 1.5rem 1.5rem;
  margin: 1.5rem auto 0 auto;
  max-width: 480px;
  color: #FFEB3B;
  font-family: inherit;
  position: relative;
  z-index: 2;
  animation: popIn 0.7s cubic-bezier(.68,-0.55,.27,1.55);
  @keyframes popIn {
    0% { transform: scale(0.7) rotate(-8deg); opacity: 0; }
    80% { transform: scale(1.1) rotate(2deg); opacity: 1; }
    100% { transform: scale(1) rotate(0deg); }
  }
`;

const CardImage = styled.img`
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 1.5rem;
  border: 3px solid #39FF14;
  box-shadow: 0 0 16px 2px #00BFFF;
  margin-bottom: 1rem;
  background: #fff;
`;

const CardTitle = styled.h2`
  font-size: 2rem;
  color: #00BFFF;
  margin: 0.2em 0 0.5em 0;
  font-family: inherit;
`;

const CardMeta = styled.div`
  font-size: 1.1rem;
  margin-bottom: 1rem;
  color: #39FF14;
`;

const CardSection = styled.div`
  margin-bottom: 1.2rem;
`;

const CardList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const CardListItem = styled.li`
  margin-bottom: 0.3em;
  color: #fff;
  font-size: 1.05rem;
`;

export default function RecipeCard({ recipe }) {
  if (!recipe) return null;
  return (
    <Card>
      <CardImage src={recipe.image} alt={recipe.title} />
      <CardTitle>{recipe.title}</CardTitle>
      <CardMeta>
        <b>Meal:</b> {recipe.mealType} | <b>Serves:</b> {recipe.serves} | <b>Difficulty:</b> {recipe.difficulty}
      </CardMeta>
      <CardSection>
        <b>Ingredients:</b>
        <CardList>
          {recipe.ingredients.map((ing, i) => (
            <CardListItem key={i}>{ing.amount} {ing.name}</CardListItem>
          ))}
        </CardList>
      </CardSection>
      <CardSection>
        <b>Steps:</b>
        <CardList>
          {recipe.steps.map((step, i) => (
            <CardListItem key={i}>{step}</CardListItem>
          ))}
        </CardList>
      </CardSection>
    </Card>
  );
}
