import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menu';
import { DietaryType, MenuCategoryId } from '../types/restaurant';
import { FoodCard } from '../components/FoodCard';
import { useLanguage } from '../context/LanguageContext';

const INITIAL_VISIBLE_COUNT = 10;

export function MenuSection() {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | DietaryType>('all');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const categoryNameMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const cat of MENU_CATEGORIES) {
      map[cat.id] = lang === 'te' ? cat.nameTe : cat.name;
    }
    return map;
  }, [lang]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (dietaryFilter !== 'all' && item.dietary !== dietaryFilter) return false;
      if (featuredOnly && !item.featured) return false;
      if (query) {
        const haystack = `${item.name} ${item.nameTe} ${item.description} ${item.descriptionTe} ${categoryNameMap[item.category] ?? ''}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [activeCategory, dietaryFilter, featuredOnly, searchQuery, categoryNameMap]);

  const visibleItems = useMemo(() => {
    if (showAll) return filteredItems;
    return filteredItems.slice(0, INITIAL_VISIBLE_COUNT);
  }, [filteredItems, showAll]);

  const remainingCount = Math.max(0, filteredItems.length - INITIAL_VISIBLE_COUNT);
  const activeCategoryObj = MENU_CATEGORIES.find((c) => c.id === activeCategory);

  const handleCategoryChange = (id: MenuCategoryId) => {
    setActiveCategory(id);
    setShowAll(false);
  };

  const handleDietaryChange = (option: 'all' | DietaryType) => {
    setDietaryFilter(option);
    setShowAll(false);
  };

  const resetFilters = () => {
    setActiveCategory('all');
    setDietaryFilter('all');
    setFeaturedOnly(false);
    setSearchQuery('');
    setShowAll(false);
  };

  return (
    <section id="menu" className="bg-[#151715] text-[#F5F0E7] py-20 sm:py-28 border-t border-[#D4AF6A]/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#D4AF6A]/20 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF6A]">
              {t.menu.kicker}
            </p>
            <h2 className="mt-3 font-serif font-normal text-[#F5F0E7]">
              {t.menu.heading}
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-[#F5F0E7]/85">
              {t.menu.intro}
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-80">
            <label htmlFor="menu-search" className="sr-only">
              {t.menu.searchLabel}
            </label>
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#D4AF6A]" aria-hidden="true" />
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowAll(false);
                }}
                placeholder={t.menu.searchPlaceholder}
                className="min-h-[48px] w-full rounded-full border border-[#D4AF6A]/35 bg-[#14251D]/45 pl-11 pr-10 text-base text-[#F5F0E7] placeholder:text-[#F5F0E7]/70 focus:border-[#D4AF6A] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setShowAll(false);
                  }}
                  aria-label={t.menu.clearSearch}
                  className="absolute right-2 inline-flex h-9 w-9 items-center justify-center rounded-full text-[#F5F0E7]/80 hover:text-[#D4AF6A]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Tabs: single swipeable row on mobile */}
        <div className="mt-8 flex flex-col gap-5">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex flex-nowrap items-center gap-2.5 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => handleCategoryChange('all')}
              className={`filter-chip ${
                activeCategory === 'all'
                  ? 'bg-[#D4AF6A] text-[#151715] border border-[#D4AF6A]'
                  : 'border border-[#D4AF6A]/35 text-[#F5F0E7]/90 hover:border-[#D4AF6A] hover:text-[#D4AF6A]'
              }`}
            >
              {t.menu.allDishes} ({MENU_ITEMS.length})
            </button>

            {MENU_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === category.id}
                onClick={() => handleCategoryChange(category.id)}
                className={`filter-chip ${
                  activeCategory === category.id
                    ? 'bg-[#D4AF6A] text-[#151715] border border-[#D4AF6A]'
                    : 'border border-[#D4AF6A]/35 text-[#F5F0E7]/90 hover:border-[#D4AF6A] hover:text-[#D4AF6A]'
                }`}
              >
                {category.code}. {lang === 'te' ? category.nameTe : category.name}
              </button>
            ))}
          </div>

          {/* Dietary & Featured Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-full border border-[#D4AF6A]/35 bg-[#14251D]/35 p-0.5">
              {(['all', 'veg', 'non-veg'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleDietaryChange(option)}
                  className={`filter-chip min-h-[44px] px-4 ${
                    dietaryFilter === option
                      ? 'bg-[#14251D] text-[#D4AF6A]'
                      : 'text-[#F5F0E7]/85 hover:text-[#F5F0E7]'
                  }`}
                >
                  {option === 'all'
                    ? t.menu.dietAll
                    : option === 'veg'
                      ? t.menu.dietVeg
                      : t.menu.dietNonVeg}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setFeaturedOnly((prev) => !prev);
                setShowAll(false);
              }}
              aria-pressed={featuredOnly}
              className={`filter-chip border ${
                featuredOnly
                  ? 'border-[#D4AF6A] bg-[#D4AF6A]/20 text-[#D4AF6A]'
                  : 'border-[#D4AF6A]/35 text-[#F5F0E7]/85 hover:border-[#D4AF6A]/70'
              }`}
            >
              {t.menu.featuredOnly}
            </button>
          </div>
        </div>

        {/* Active Category Description */}
        {activeCategoryObj && (
          <p className="mt-5 text-base text-[#D4AF6A]">
            {activeCategoryObj.code}.{' '}
            {lang === 'te' ? activeCategoryObj.nameTe : activeCategoryObj.name} —{' '}
            {lang === 'te' ? activeCategoryObj.subtitleTe : activeCategoryObj.subtitle}
          </p>
        )}

        {/* Menu Grid */}
        {visibleItems.length > 0 ? (
          <>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleItems.map((item) => (
                <FoodCard
                  key={item.id}
                  item={item}
                  categoryName={categoryNameMap[item.category] ?? item.category}
                />
              ))}
            </div>

            {filteredItems.length > INITIAL_VISIBLE_COUNT && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="btn btn-outline text-xs"
                >
                  {showAll ? (
                    <>
                      <span>{t.menu.showLess}</span>
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>
                        {t.menu.seeMore} (+{remainingCount})
                      </span>
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mt-12 border border-[#D4AF6A]/30 bg-[#14251D]/35 p-10 text-center">
            <p className="font-serif text-2xl text-[#F5F0E7]">
              {t.menu.emptyTitle}
            </p>
            <p className="mt-2 text-base text-[#F5F0E7]/80">
              {t.menu.emptyBody}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="btn btn-outline mt-6 text-xs"
            >
              {t.menu.resetFilters}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
