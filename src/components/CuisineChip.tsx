import { motion } from 'framer-motion';
import React from 'react';
import { FoodImage } from './FoodImage';

interface CuisineChipProps {
  name: string;
  image: string;
  active?: boolean;
  onClick: () => void;
}

export const CuisineChip: React.FC<CuisineChipProps> = ({
  name,
  image,
  active = false,
  onClick,
}) => {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -4, scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 360, damping: 20 }}
      className="flex shrink-0 flex-col items-center gap-2 focus:outline-none group"
    >
      <div
        className={`h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-full p-1 transition-all ${
          active
            ? 'ring-3 ring-[#FC8019] ring-offset-2 ring-offset-white dark:ring-offset-[#161822] shadow-lg shadow-orange-500/20'
            : 'ring-1 ring-black/5 dark:ring-white/10 group-hover:ring-[#FC8019]/50'
        }`}
      >
        <FoodImage
          src={image}
          alt={name}
          className="h-full w-full rounded-full"
        />
      </div>
      <span
        className={`text-xs sm:text-sm font-semibold whitespace-nowrap ${
          active
            ? 'text-[#FC8019]'
            : 'text-[#282C3F] dark:text-slate-200 group-hover:text-[#FC8019]'
        }`}
      >
        {name}
      </span>
    </motion.button>
  );
};
