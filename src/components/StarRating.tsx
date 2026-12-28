import { Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface StarRatingProps {
  rating: number;
  size?: 'sm' | 'md';
}

export function StarRating({ rating, size = 'sm' }: StarRatingProps) {
  const { num, lang } = useLanguage();
  const iconClass = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  const filledCount = Math.round(rating);
  const label =
    lang === 'fa'
      ? `امتیاز ${num(rating.toFixed(1))} از ۵ ستاره`
      : `${rating.toFixed(1)} out of 5 stars`;

  return (
    <span className="inline-flex items-center gap-0.5" aria-label={label}>
      {[1, 2, 3, 4, 5].map((index) => (
        <Star
          key={index}
          className={`${iconClass} ${
            index <= filledCount
              ? 'fill-[#d97706] text-[#d97706]'
              : 'fill-transparent text-[#cbd2cd]'
          }`}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}
