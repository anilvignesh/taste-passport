import { useState } from 'react';
import type { Dish } from '../data/mock';

export function Rating({ dish, onRate }: { dish: Dish; onRate: (value: string) => void }) {
  const [liked, setLiked] = useState('');
  const [again, setAgain] = useState('');
  return (
    <div className="rating">
      <strong>{dish.name}</strong>
      <p>How was it?</p>
      <div className="chips">
        {['Loved it', 'Not for me'].map((v) => (
          <button
            key={v}
            className={`chip ${liked === v ? 'active' : ''}`}
            onClick={() => {
              setLiked(v);
              onRate(`${v}; ${again}`);
            }}
          >
            {v}
          </button>
        ))}
      </div>
      <p>Would you order it again?</p>
      <div className="chips">
        {['Yes', 'No'].map((v) => (
          <button
            key={v}
            className={`chip ${again === v ? 'active' : ''}`}
            onClick={() => {
              setAgain(v);
              onRate(`${liked}; ${v}`);
            }}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}
