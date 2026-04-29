import { useState, useMemo } from 'react';
import { SearchBar } from './components/SearchBar';
import { Filter } from './components/Filter';
import { PlatformGrid } from './components/PlatformGrid';
import { platforms } from './data/platforms';
import type { FilterState } from './types';

function App() {
  const [filters, setFilters] = useState<FilterState>({
    region: 'all',
    category: 'all',
    pricing: 'all',
    search: '',
  });

  const filteredPlatforms = useMemo(() => {
    return platforms.filter((platform) => {
      if (filters.region !== 'all' && platform.region !== filters.region) {
        return false;
      }
      if (filters.category !== 'all' && !platform.categories.includes(filters.category)) {
        return false;
      }
      if (filters.pricing !== 'all' && platform.pricing !== filters.pricing) {
        return false;
      }
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        return (
          platform.name.toLowerCase().includes(searchLower) ||
          platform.description.toLowerCase().includes(searchLower)
        );
      }
      return true;
    });
  }, [filters]);

  return (
    <div className="min-h-screen pb-12">
      {/* 页头 */}
      <header className="pt-12 pb-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-white/80 shadow-sm mb-6">
            <span className="text-sm">✨</span>
            <span className="text-sm text-gray-600">发现你的远程工作机会</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4 tracking-tight">
            远程工作平台导航
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            精选国内外优质远程工作平台，为你打开自由工作的大门
          </p>
        </div>
      </header>

      {/* 主内容 */}
      <main className="max-w-5xl mx-auto px-4">
        {/* 搜索框 */}
        <div className="mb-6">
          <SearchBar
            value={filters.search}
            onChange={(search) => setFilters({ ...filters, search })}
          />
        </div>

        {/* 筛选器 */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-white/80 shadow-sm p-5 mb-8">
          <Filter filters={filters} onChange={setFilters} />
        </div>

        {/* 结果统计 */}
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            共 <span className="font-semibold text-gray-700">{filteredPlatforms.length}</span> 个平台
          </p>
          {filters.search && (
            <button
              onClick={() => setFilters({ ...filters, search: '' })}
              className="text-sm text-primary-500 hover:text-primary-600 transition-colors"
            >
              清除搜索
            </button>
          )}
        </div>

        {/* 平台列表 */}
        <PlatformGrid platforms={filteredPlatforms} />
      </main>

      {/* 页脚 */}
      <footer className="mt-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/40 backdrop-blur-sm">
          <span className="text-sm text-gray-400">☁️</span>
          <span className="text-sm text-gray-400">远程工作平台导航 · 持续更新中</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
