import React, { useState } from 'react';
import '../styles/SelectGeneration.css';

const generations = [
  { label: 'X世代', years: '1965年中頃〜1980年中頃生まれ' },
  { label: 'Y世代', years: '1980年中頃〜1995年生まれ' },
  { label: 'Z世代', years: '1995年〜2010年生まれ' },
];

function SelectGeneration({ onStart }) {
  const [index, setIndex] = useState(0);
  const current = generations[index];

  return (
    <div className="select-container">
      <h2>{current.label}</h2>
      <p>{current.years}</p>
      <div>
        <button onClick={() => setIndex((index - 1 + generations.length) % generations.length)}>←</button>
        <button onClick={() => setIndex((index + 1) % generations.length)}>→</button>
      </div>
      <button onClick={() => onStart(current.label)}>START</button>
    </div>
  );
}

export default SelectGeneration;
