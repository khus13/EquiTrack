import { IconGrid, IconList } from './Icons.jsx';

export default function ViewToggle({ value, onChange, label = 'View' }) {
  return (
    <div className="inline-flex items-center gap-1 rounded-xl border border-surface-line bg-surface-raised p-1" role="group" aria-label={`${label} mode`}>
      <button type="button" onClick={() => onChange('grid')} aria-label="Grid view" aria-pressed={value === 'grid'}
        className={`rounded-lg p-2 transition ${value === 'grid' ? 'bg-accent/15 text-primary' : 'text-muted hover:bg-surface-sunken'}`}>
        <IconGrid className="h-4 w-4" />
      </button>
      <button type="button" onClick={() => onChange('list')} aria-label="List view" aria-pressed={value === 'list'}
        className={`rounded-lg p-2 transition ${value === 'list' ? 'bg-accent/15 text-primary' : 'text-muted hover:bg-surface-sunken'}`}>
        <IconList className="h-4 w-4" />
      </button>
    </div>
  );
}
