import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import SelectControl from '../components/ui/SelectControl.jsx';
import { useApi } from '../hooks/useApi.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useListQuery, useSearchBox } from '../hooks/useListQuery.js';
import { api, equipmentImageUrl } from '../lib/api.js';
import { useMeta } from '../context/MetaContext.jsx';
import { EQUIPMENT_STATUS_LABEL, homePathFor, PAGE_SIZE } from '../lib/constants.js';
import { Breadcrumbs, DataTable, Pagination } from '../components/ui/Data.jsx';
import { EquipmentStatusBadge } from '../components/ui/Badges.jsx';
import { EmptyState, ErrorState, CardSkeleton } from '../components/ui/Feedback.jsx';
import Button from '../components/ui/Button.jsx';
import { IconSearch, IconPin, IconBox, IconChevronRight, IconImage } from '../components/ui/Icons.jsx';
import ViewToggle from '../components/ui/ViewToggle.jsx';
import { useViewMode } from '../hooks/useViewMode.js';

/** A group of toggle chips; click an active chip again to clear it. */
function Chips({ title, items, field, query, setQuery }) {
  return (
    <fieldset className="mb-6">
      <legend className="mb-2 font-display text-h3 text-secondary-300">{title}</legend>
      <div className="flex flex-wrap gap-2">
        {items.map((it) => {
          const active = String(query[field]) === String(it.value);
          const value = active ? '' : it.value;
          // changing campus clears building; changing category clears type
          const patch = field === 'campus_id' ? { campus_id: value, building_id: '' }
            : field === 'category_id' ? { category_id: value, type_id: '' } : { [field]: value };
          return (
            <button key={it.value} type="button" aria-pressed={active} className={`chip ${active ? 'chip-active' : ''}`} onClick={() => setQuery(patch)}>
              {it.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Equipment directory: search + filters by category, campus, building, type and status. */
export default function Directory() {
  const { user } = useAuth();
  const { meta } = useMeta();
  const { query, setQuery, reset } = useListQuery({ q: '', category_id: '', campus_id: '', building_id: '', type_id: '', status: '', page: 1 });
  const [text, setText] = useSearchBox(query, setQuery);
  const [showFilters, setShowFilters] = useState(false);   // phones: filters start collapsed
  const [view, setView] = useViewMode('equipment-directory');
  const [sort, setSort] = useState({ key: 'name', dir: 'asc' });

  const { data, loading, error, reload } = useApi(() => api.get('/equipment', { ...query, per_page: PAGE_SIZE }), [JSON.stringify(query)]);

  useEffect(() => {
    const refresh = () => reload();
    const onMessage = (event) => {
      if (event.data?.type === 'report-submitted' || event.data?.type === 'report-deleted') refresh();
    };
    window.addEventListener('equitrack:report-submitted', refresh);
    window.addEventListener('equitrack:report-deleted', refresh);
    window.addEventListener('focus', refresh);
    const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('equitrack-updates') : null;
    if (channel) channel.addEventListener('message', onMessage);
    return () => {
      window.removeEventListener('equitrack:report-submitted', refresh);
      window.removeEventListener('equitrack:report-deleted', refresh);
      window.removeEventListener('focus', refresh);
      channel?.removeEventListener('message', onMessage);
      channel?.close();
    };
  }, [reload]);

  const buildings = meta.buildings.filter((b) => !query.campus_id || String(b.campus_id) === String(query.campus_id));
  const types = meta.equipment_types.filter((t) => !query.category_id || String(t.category_id) === String(query.category_id));
  const hasFilters = ['q', 'category_id', 'campus_id', 'building_id', 'type_id', 'status'].some((k) => query[k]);
  const items = useMemo(() => [...(data?.items || [])].sort((a, b) => {
    const result = String(a[sort.key] || '').localeCompare(String(b[sort.key] || ''), undefined, { numeric: true, sensitivity: 'base' });
    return sort.dir === 'asc' ? result : -result;
  }), [data, sort]);
  const columns = [
    { key: 'name', header: 'Equipment', sortKey: 'name', render: (e) => (
      <div className="flex min-w-[13rem] items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-surface-sunken text-muted">
          {e.image_id ? <img src={equipmentImageUrl(e.id)} alt="" className="h-full w-full object-cover" /> : <IconImage className="h-5 w-5" />}
        </div><div><p className="font-semibold">{e.name}</p><p className="text-tiny text-muted">{e.asset_tag}</p></div>
      </div>) },
    { key: 'location', header: 'Location', render: (e) => <div><p>{e.room_name}, {e.building_name}</p><p className="text-tiny text-muted">{e.campus_name}</p></div> },
    { key: 'category', header: 'Category / type', render: (e) => <div>{e.category_name}<p className="text-tiny text-muted">{e.type_name || '—'}</p></div> },
    { key: 'status', header: 'Condition', sortKey: 'status', render: (e) => <EquipmentStatusBadge status={e.status} /> },
    { key: 'report', header: 'Latest report', render: (e) => e.latest_report_id
      ? <Link to={`/reports/${e.latest_report_id}`} className="link">View report</Link>
      : <span className="text-muted">No reports</span> },
  ];
  const onSort = (key) => setSort((current) => ({ key, dir: current.key === key && current.dir === 'asc' ? 'desc' : 'asc' }));

  return (
    <div className="mx-auto w-full min-w-0 max-w-7xl flex-1 px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: 'Home', to: user ? homePathFor(user) : '/' }, { label: 'Equipment directory' }]} />
      <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-[18rem_minmax(0,1fr)]">
        {/* ---------- filters ---------- */}
        <aside aria-label="Filters" className="lg:sticky lg:top-24 lg:h-fit">
          <div className="mb-5 flex items-baseline justify-between">
            <h2 className="text-h1 font-extrabold">Filters</h2>
            <div className="flex items-center gap-4">
              {hasFilters && <button type="button" onClick={() => { setText(''); reset(); }} className="font-display font-semibold text-primary hover:text-primary-light">Reset</button>}
              <button type="button" className="btn btn-outline btn-sm lg:hidden" aria-expanded={showFilters} aria-controls="filter-panel" onClick={() => setShowFilters((v) => !v)}>
                {showFilters ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
          <div id="filter-panel" className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
          <fieldset className="mb-6">
            <legend className="mb-2 font-display text-h3 text-secondary-300">Category</legend>
            <SelectControl aria-label="Equipment category" value={query.category_id}
              onChange={(event) => setQuery({ category_id: event.target.value, type_id: '' })}
              options={meta.categories.map((category) => ({ value: category.id, label: category.name }))} placeholder="All categories" className="py-2.5" />
          </fieldset>
          <Chips query={query} setQuery={setQuery} title="Campus" field="campus_id" items={meta.campuses.map((c) => ({ value: c.id, label: c.name }))} />
          <fieldset className="mb-6">
            <legend className="mb-2 font-display text-h3 text-secondary-300">Building</legend>
            <SelectControl aria-label="Equipment building" value={query.building_id}
              onChange={(event) => setQuery({ building_id: event.target.value })}
              options={buildings.map((building) => ({ value: building.id, label: building.name }))} placeholder="All buildings" className="py-2.5" />
          </fieldset>
          <fieldset className="mb-6">
            <legend className="mb-2 font-display text-h3 text-secondary-300">Type</legend>
            <SelectControl
              aria-label="Equipment type"
              value={query.type_id}
              onChange={(event) => setQuery({ type_id: event.target.value })}
              options={types.map((type) => ({ value: type.id, label: type.name }))}
              placeholder="All types"
              className="py-2.5"
            />
          </fieldset>
          <fieldset>
            <legend className="mb-2 font-display text-h3 text-secondary-300">Status</legend>
            <SelectControl
              aria-label="Equipment status"
              value={query.status}
              onChange={(event) => setQuery({ status: event.target.value })}
              options={Object.entries(EQUIPMENT_STATUS_LABEL).map(([value, label]) => ({ value, label }))}
              placeholder="All statuses"
              className="py-2.5"
            />
          </fieldset>
          </div>
        </aside>

        {/* ---------- results ---------- */}
        <section className="min-w-0" aria-live="polite">
          <div className="relative mb-5">
            <IconSearch className="pointer-events-none absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-primary" />
            <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="Search by name, asset tag, building or room…" aria-label="Search the directory"
                   className="input rounded-xl py-3 pl-12 pr-4" />
          </div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h1>{data ? `${data.pagination.total} result${data.pagination.total === 1 ? '' : 's'}` : 'Directory'}</h1>
            <ViewToggle value={view} onChange={setView} label="Equipment" />
          </div>

          {error ? <ErrorState message={error.message} onRetry={reload} />
            : loading && !data ? <CardSkeleton />
            : data.items.length === 0
              ? <EmptyState icon={IconBox} title="No equipment found" hint="Try removing a filter or searching for something else." action={hasFilters && <Button variant="outline" onClick={() => { setText(''); reset(); }}>Clear filters</Button>} />
              : (
                <>
                  {view === 'list' ? (
                    <DataTable caption="Equipment directory" columns={columns} rows={items} loading={loading}
                      sort={sort} onSort={onSort} />
                  ) : <ul className={`grid gap-4 sm:grid-cols-2 2xl:grid-cols-3 ${loading ? 'opacity-60' : ''}`}>
                    {items.map((e) => {
                      const card = (
                        <div className={`flex h-full flex-col overflow-hidden rounded-2xl border border-surface-line bg-surface-raised shadow-card transition ${e.latest_report_id ? 'group-hover:-translate-y-0.5 group-hover:border-primary/40' : ''}`}>
                          <div className="h-40 w-full bg-surface-sunken">
                            {e.image_id && <img src={equipmentImageUrl(e.id)} alt={`Report photo for ${e.name}`} loading="lazy"
                              onError={(event) => { event.currentTarget.hidden = true; }} className="h-full w-full object-cover" />}
                          </div>
                          <div className="flex flex-1 flex-col p-5">
                            <div className="flex items-start justify-between gap-3">
                              <h3 className="break-words font-display">{e.name}</h3>
                              {e.latest_report_id && <IconChevronRight className="mt-1 h-5 w-5 shrink-0 text-accent transition-transform group-hover:translate-x-1" />}
                            </div>
                            <p className="text-tiny text-muted">{e.asset_tag} · {e.type_name || e.category_name}</p>
                            <p className="mt-2 flex items-start gap-1.5 text-small text-neutral-200"><IconPin className="mt-0.5 h-4 w-4 shrink-0 text-muted" />{e.room_name}, {e.building_name} · {e.campus_name}</p>
                            <div className="mt-auto pt-4"><EquipmentStatusBadge status={e.status} /></div>
                          </div>
                        </div>
                      );
                      return (
                        <li key={e.id} className="h-full">
                          {e.latest_report_id
                            ? <Link to={`/reports/${e.latest_report_id}`} aria-label={`View latest report for ${e.name}`}
                                className="group block h-full rounded-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">{card}</Link>
                            : card}
                        </li>
                      );
                    })}
                  </ul>}
                  <Pagination pagination={data.pagination} onPage={(p) => setQuery({ page: p })} />
                </>
              )}
        </section>
      </div>
    </div>
  );
}
