import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApi } from '../../hooks/useApi.js';
import { useListQuery, useSearchBox } from '../../hooks/useListQuery.js';
import { api, imageUrl, notifyReportDeleted } from '../../lib/api.js';
import { useMeta } from '../../context/MetaContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { PageHeader, SearchFilterBar, FilterSelect, DataTable, Pagination } from '../../components/ui/Data.jsx';
import { StatusBadge, PriorityTag } from '../../components/ui/Badges.jsx';
import { CardSkeleton, EmptyState, ErrorState } from '../../components/ui/Feedback.jsx';
import { PAGE_SIZE, STATUSES, PRIORITIES } from '../../lib/constants.js';
import { formatDate, placeOf } from '../../lib/format.js';
import { ConfirmDialog } from '../../components/ui/Modal.jsx';
import { IconClipboard, IconEdit, IconImage, IconTrash } from '../../components/ui/Icons.jsx';
import Button from '../../components/ui/Button.jsx';
import ViewToggle from '../../components/ui/ViewToggle.jsx';
import { useViewMode } from '../../hooks/useViewMode.js';

/** Report management table: search, filter, sort, paginate. Everything lives in the URL. */
export default function ManageReports() {
  const { meta } = useMeta();
  const toast = useToast();
  const { query, setQuery, reset } = useListQuery({ q: '', status: '', priority: '', category_id: '', campus_id: '', building_id: '', from: '', to: '', sort: 'created_at', dir: 'desc', page: 1 });
  const [text, setText] = useSearchBox(query, setQuery);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [view, setView] = useViewMode('admin-reports', 'list');

  const { data, loading, error, reload } = useApi(() => api.get('/reports', { ...query, per_page: PAGE_SIZE }), [JSON.stringify(query)]);

  const remove = async () => {
    setDeleting(true);
    try {
      await api.del(`/reports/${toDelete.id}`);
      notifyReportDeleted();
      toast.success('Report deleted.');
      setToDelete(null);
      if (data?.items.length === 1 && query.page > 1) setQuery({ page: query.page - 1 });
      else reload();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setDeleting(false);
    }
  };

  // click a header: same column flips direction, new column starts descending (priority starts "asc" = Urgent first)
  const onSort = (key) => setQuery(query.sort === key
    ? { sort: key, dir: query.dir === 'asc' ? 'desc' : 'asc', page: 1 }
    : { sort: key, dir: key === 'priority' || key === 'item_name' ? 'asc' : 'desc', page: 1 });

  const columns = [
    { key: 'item', header: 'Item', sortKey: 'item_name', render: (r) => (
      <div className="flex min-w-[13rem] items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface-raised text-muted">
          {r.image_id ? <img src={imageUrl(r.image_id)} alt="" loading="lazy" className="h-full w-full object-cover" /> : <IconImage className="h-5 w-5" />}
        </div>
        <div className="min-w-0"><Link to={`/admin/reports/${r.id}`} className="font-semibold text-white hover:text-accent hover:underline">{r.item_name}</Link><p className="text-tiny text-muted">{r.reference_no}</p></div>
      </div>) },
    { key: 'place', header: 'Location', render: (r) => <div className="min-w-[10rem]"><p>{placeOf(r)}</p><p className="text-tiny text-muted">{r.campus_name}</p></div> },
    { key: 'reporter', header: 'Reporter', render: (r) => r.reporter_name },
    { key: 'priority', header: 'Priority', sortKey: 'priority', render: (r) => <PriorityTag priority={r.priority} /> },
    { key: 'status', header: 'Status', sortKey: 'status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'created', header: 'Submitted', sortKey: 'created_at', render: (r) => <span className="whitespace-nowrap">{formatDate(r.created_at)}</span> },
    { key: 'actions', header: 'Actions', className: 'text-right', render: (r) => (
      <div className="flex justify-end gap-2">
        <Button variant="outline" size="sm" to={`/admin/reports/${r.id}?edit=1`} aria-label={`Edit ${r.reference_no}`}>
          <IconEdit className="h-4 w-4" /> Edit
        </Button>
        <Button variant="danger" size="sm" onClick={() => setToDelete(r)} aria-label={`Delete ${r.reference_no}`}>
          <IconTrash className="h-4 w-4" /> Delete
        </Button>
      </div>
    ) },
  ];

  const filtered = ['q', 'status', 'priority', 'category_id', 'campus_id', 'building_id', 'from', 'to'].some((k) => query[k]);
  return (
    <>
      <PageHeader title="All reports" subtitle="Search, filter and update every report." breadcrumbs={[{ label: 'Admin', to: '/admin' }, { label: 'All reports' }]}
        actions={<ViewToggle value={view} onChange={setView} label="Reports" />} />
      <SearchFilterBar value={text} onChange={setText} placeholder="Search reports…" showReset={filtered} onReset={() => { setText(''); reset(); }}>
        <FilterSelect label="Status" placeholder="All statuses" value={query.status} onChange={(v) => setQuery({ status: v })} options={STATUSES.map((s) => ({ value: s, label: s }))} />
        <FilterSelect label="Priority" placeholder="All priorities" value={query.priority} onChange={(v) => setQuery({ priority: v })} options={PRIORITIES.map((s) => ({ value: s, label: s }))} />
        <FilterSelect label="Category" placeholder="All categories" value={query.category_id} onChange={(v) => setQuery({ category_id: v })} options={meta.categories.map((c) => ({ value: c.id, label: c.name }))} />
        <FilterSelect label="Campus" placeholder="All campuses" value={query.campus_id} onChange={(v) => setQuery({ campus_id: v })} options={meta.campuses.map((c) => ({ value: c.id, label: c.name }))} />
        <FilterSelect label="Building" placeholder="All buildings" value={query.building_id} onChange={(v) => setQuery({ building_id: v })} options={meta.buildings.map((b) => ({ value: b.id, label: b.name }))} />
        <label className="flex w-full min-w-0 items-center justify-between gap-2 rounded-xl border border-surface-line bg-surface-raised px-3 py-2.5 text-small text-muted">
          From <input type="date" aria-label="Reports from date" value={query.from} onChange={(e) => setQuery({ from: e.target.value })} className="min-w-0 flex-1 bg-transparent text-small text-white" />
        </label>
        <label className="flex w-full min-w-0 items-center justify-between gap-2 rounded-xl border border-surface-line bg-surface-raised px-3 py-2.5 text-small text-muted">
          To <input type="date" aria-label="Reports to date" value={query.to} onChange={(e) => setQuery({ to: e.target.value })} className="min-w-0 flex-1 bg-transparent text-small text-white" />
        </label>
      </SearchFilterBar>

      {view === 'list' ? (
        <DataTable caption="Reports" columns={columns} rows={data?.items} loading={loading} error={error} onRetry={reload}
          sort={{ key: query.sort, dir: query.dir }} onSort={onSort}
          empty={<EmptyState icon={IconClipboard} title="No reports found" hint={filtered ? 'Try clearing a filter.' : 'Reports will appear here as users submit them.'} />} />
      ) : error ? <ErrorState message={error.message} onRetry={reload} />
        : loading && !data ? <CardSkeleton />
          : !data?.items.length ? <EmptyState icon={IconClipboard} title="No reports found" hint={filtered ? 'Try clearing a filter.' : 'Reports will appear here as users submit them.'} />
            : <ul className={`grid gap-4 md:grid-cols-2 2xl:grid-cols-3 ${loading ? 'opacity-60' : ''}`} aria-busy={loading}>
            {(data?.items || []).map((r) => (
              <li key={r.id} className="card flex min-w-0 flex-col gap-4">
                <div className="flex items-start gap-3">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-surface-sunken">
                    {r.image_id ? <img src={imageUrl(r.image_id)} alt="" className="h-full w-full object-cover" /> : <IconImage className="m-4 h-6 w-6 text-muted" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link to={`/admin/reports/${r.id}`} className="font-semibold hover:text-primary">{r.item_name}</Link>
                    <p className="text-tiny text-muted">{r.reference_no} · {formatDate(r.created_at)}</p>
                  </div>
                </div>
                <p className="text-small text-muted">{placeOf(r)} · {r.campus_name}</p>
                <div className="flex flex-wrap gap-2"><StatusBadge status={r.status} /><PriorityTag priority={r.priority} /></div>
                <p className="text-small">Reported by {r.reporter_name}</p>
                <div className="mt-auto flex gap-2 border-t border-surface-line pt-3">
                  <Button variant="outline" size="sm" to={`/admin/reports/${r.id}?edit=1`}><IconEdit className="h-4 w-4" /> Edit</Button>
                  <Button variant="danger" size="sm" onClick={() => setToDelete(r)}><IconTrash className="h-4 w-4" /> Delete</Button>
                </div>
              </li>
            ))}
          </ul>}
      <Pagination pagination={data?.pagination} onPage={(p) => setQuery({ page: p })} />
      <ConfirmDialog open={!!toDelete} onClose={() => !deleting && setToDelete(null)} danger loading={deleting}
        confirmLabel="Delete report" title="Delete this report?"
        message={`“${toDelete?.item_name}” will be permanently deleted, including its photos and history.`}
        onConfirm={remove} />
    </>
  );
}
