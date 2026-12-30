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
  'flex items-center justify-between gap-3 whitespace-nowrap rounded-xl px-3 py-2 text-left text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 xl:w-full';
const activeButton = 'bg-slate-900 text-white shadow-md shadow-slate-900/15';
const idleButton = 'bg-white text-slate-600 shadow-sm hover:bg-slate-100 hover:text-slate-900';
const disabledButton = 'cursor-not-allowed bg-white/60 text-slate-300 shadow-none';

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
      className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm sm:p-5"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 id={headingId} className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
          {title}
        </h3>
        <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-slate-400 shadow-sm">
          {total}
        </span>
      </div>

      <div className="flex max-h-44 gap-2 overflow-x-auto pb-1 xl:max-h-none xl:flex-col xl:overflow-visible xl:pb-0">
        {renderButton('__all__', allLabel, total, null)}
        {options.map((option) => renderButton(option.key, option.label, option.count, option))}
      </div>
    </section>
  );
};
