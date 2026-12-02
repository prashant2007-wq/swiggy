import { motion } from 'framer-motion';
import { Clock, Star } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';
import type { Restaurant } from '../types';
import { FoodImage } from './FoodImage';

interface RestaurantCardProps {
  restaurant: Restaurant;
  poolId?: string;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant, poolId }) => {
  const targetUrl = poolId ? `/pool/${poolId}` : `/pools?restaurant=${restaurant.id}`;

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="group"
    >
      <Link
        to={targetUrl}
        className="block rounded-[20px] p-2.5 transition-shadow duration-300 hover:shadow-xl hover:shadow-orange-500/10 glass-panel"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px]">
          <FoodImage
            src={restaurant.image}
            alt={restaurant.name}
            className="h-full w-full transition-transform duration-500 group-hover:scale-108"
          />
          {/* Bottom gradient overlay with Swiggy-style offer text */}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
          <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between">
            <span className="text-[15px] font-extrabold tracking-tight text-white drop-shadow-sm">
              {restaurant.offerText}
            </span>
            {restaurant.isPureVeg && (
              <span className="shrink-0 whitespace-nowrap rounded-md bg-[#60B246] px-1.5 py-0.5 text-[10px] font-bold text-white">
                PURE VEG
              </span>
            )}
          </div>
        </div>

        <div className="mt-3 px-1 pb-1">
          <h3 className="truncate text-[17px] font-bold text-[#282C3F] dark:text-white">
            {restaurant.name}
          </h3>

          <div className="mt-1 flex items-center gap-2 text-sm font-semibold text-[#282C3F] dark:text-slate-200">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#48C479] px-1.5 py-0.5 text-xs font-bold text-white">
              <Star className="h-3 w-3 fill-white text-white" />
              {restaurant.rating.toFixed(1)}
            </span>
            <span className="text-[#686B78] dark:text-slate-400">•</span>
            <span className="inline-flex items-center gap-1 text-xs font-bold">
              <Clock className="h-3.5 w-3.5 text-[#FC8019]" />
              {restaurant.deliveryTime} mins
            </span>
          </div>

          <p className="mt-1 truncate text-xs font-medium text-[#686B78] dark:text-slate-400">
            {restaurant.cuisines.join(', ')}
          </p>
          <div className="mt-0.5 flex items-center justify-between text-xs text-[#93959F] dark:text-slate-500">
            <span className="truncate">{restaurant.area}</span>
            <span className="font-semibold text-[#686B78] dark:text-slate-400">
              ₹{restaurant.costForTwo} for two
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
