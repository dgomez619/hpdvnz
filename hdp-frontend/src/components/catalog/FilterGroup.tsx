// src/components/catalog/FilterGroup.tsx
import type { FacetOption } from '../../utils/propertyFilters';

interface FilterGroupProps {
  id: string;
  title: string;
  allLabel: string;
  total: number;
  options: FacetOption[];
  activeKey: string | null; // null = "All"
  onSelect: (option: FacetOption | null) => void;
}

const baseButton =
  'flex shrink-0 items-center justify-between gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-left text-xs font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-1 xl:w-full xl:gap-3 xl:rounded-xl xl:border-transparent xl:px-3 xl:py-2 xl:text-sm xl:focus-visible:ring-offset-2';
const activeButton = 'border-slate-900 bg-slate-900 text-white shadow-sm shadow-slate-900/15 xl:shadow-md';
const idleButton = 'border-slate-200/80 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 xl:shadow-sm';
const disabledButton = 'cursor-not-allowed border-slate-200/50 bg-white/50 text-slate-300 shadow-none';

export const FilterGroup = ({ id, title, allLabel, total, options, activeKey, onSelect }: FilterGroupProps) => {
  const headingId = `${id}-heading`;

  const renderButton = (key: string, label: string, count: number, option: FacetOption | null) => {
    const isActive = option ? activeKey === option.key : activeKey === null;
    // Keep the active option enabled so the current selection is always visible.
    const isDisabled = !isActive && count === 0;
    const stateClass = isActive ? activeButton : isDisabled ? disabledButton : idleButton;

    return (
      <button
        key={key}
        type="button"
        aria-pressed={isActive}
        disabled={isDisabled}
        onClick={() => onSelect(option)}
        className={`${baseButton} ${stateClass}`}
      >
        <span>{label}</span>
        <span className={`text-[10px] font-bold ${isActive ? 'text-white/70' : 'text-slate-400'}`}>{count}</span>
      </button>
    );
  };

  return (
    <section
      aria-labelledby={headingId}
      className="px-3 py-2.5 xl:rounded-2xl xl:border xl:border-slate-200 xl:bg-slate-50/70 xl:p-5 xl:shadow-sm"
    >
      <div className="mb-2 flex items-center justify-between gap-2 xl:mb-4 xl:gap-3">
        <h3 id={headingId} className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
          {title}
        </h3>
        <span className="text-[10px] font-semibold text-slate-400 xl:rounded-full xl:bg-white xl:px-2.5 xl:py-1 xl:font-bold xl:shadow-sm">
          {total}
        </span>
      </div>

      <div className="flex gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden xl:flex-col xl:gap-2 xl:overflow-visible">
        {renderButton('__all__', allLabel, total, null)}
        {options.map((option) => renderButton(option.key, option.label, option.count, option))}
      </div>
    </section>
  );
};
