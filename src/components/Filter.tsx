import type { Region, Category, Pricing, FilterState } from '../types';
import { categoryLabels, regionLabels, pricingLabels } from '../data/platforms';

interface FilterProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

export function Filter({ filters, onChange }: FilterProps) {
  const handleRegionChange = (region: Region | 'all') => {
    onChange({ ...filters, region });
  };

  const handleCategoryChange = (category: Category | 'all') => {
    onChange({ ...filters, category });
  };

  const handlePricingChange = (pricing: Pricing | 'all') => {
    onChange({ ...filters, pricing });
  };

  return (
    <div className="space-y-3">
      {/* 地区筛选 */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-gray-500 w-10">地区</span>
        <FilterButton
          active={filters.region === 'all'}
          onClick={() => handleRegionChange('all')}
        >
          全部
        </FilterButton>
        {Object.entries(regionLabels).map(([key, label]) => (
          <FilterButton
            key={key}
            active={filters.region === key}
            onClick={() => handleRegionChange(key as Region)}
          >
            {label}
          </FilterButton>
        ))}
      </div>

      {/* 类型筛选 */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-gray-500 w-10">类型</span>
        <FilterButton
          active={filters.category === 'all'}
          onClick={() => handleCategoryChange('all')}
        >
          全部
        </FilterButton>
        {Object.entries(categoryLabels).map(([key, label]) => (
          <FilterButton
            key={key}
            active={filters.category === key}
            onClick={() => handleCategoryChange(key as Category)}
          >
            {label}
          </FilterButton>
        ))}
      </div>

      {/* 付费模式筛选 */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-gray-500 w-10">付费</span>
        <FilterButton
          active={filters.pricing === 'all'}
          onClick={() => handlePricingChange('all')}
        >
          全部
        </FilterButton>
        {Object.entries(pricingLabels).map(([key, label]) => (
          <FilterButton
            key={key}
            active={filters.pricing === key}
            onClick={() => handlePricingChange(key as Pricing)}
          >
            {label}
          </FilterButton>
        ))}
      </div>
    </div>
  );
}

interface FilterButtonProps {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

function FilterButton({ active, onClick, children }: FilterButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 text-sm rounded-xl transition-all duration-200 ${
        active
          ? 'bg-gradient-to-r from-orange-500 to-orange-400 text-white shadow-sm shadow-orange-200'
          : 'bg-white/60 text-gray-600 hover:bg-white hover:text-gray-800 hover:shadow-sm'
      }`}
    >
      {children}
    </button>
  );
}
