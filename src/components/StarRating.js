import React from 'react';
import { Star } from 'lucide-react';

export const StarRating = ({ value, onChange, readonly = false, size = 24 }) => {
  const [hoverValue, setHoverValue] = React.useState(0);

  const handleClick = (rating) => {
    if (!readonly && onChange) {
      onChange(rating);
    }
  };

  return (
    <div className="flex gap-1" data-testid="star-rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => handleClick(star)}
          onMouseEnter={() => !readonly && setHoverValue(star)}
          onMouseLeave={() => !readonly && setHoverValue(0)}
          disabled={readonly}
          className={`transition-transform duration-200 ${!readonly ? 'hover:scale-110 cursor-pointer' : 'cursor-default'}`}
          data-testid={`star-${star}`}
        >
          <Star
            size={size}
            className={`${
              star <= (hoverValue || value)
                ? 'fill-poli-yellow text-poli-yellow'
                : 'fill-none text-white/30'
            } transition-colors duration-200`}
          />
        </button>
      ))}
    </div>
  );
};

export default StarRating;