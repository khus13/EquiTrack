import { useState } from 'react';
import { useApi } from '../../hooks/useApi.js';
import { useListQuery, useSearchBox } from '../../hooks/useListQuery.js';
import { api, notifyReportDeleted } from '../../lib/api.js';
import { PAGE_SIZE } from '../../lib/constants.js';
import { useToast } from '../../context/ToastContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { hasRole } from '../../lib/constants.js';
import { PageHeader, SearchFilterBar, FilterSelect, Pagination, DataTable } from '../../components/ui/Data.jsx';
import { ConfirmDialog } from '../../components/ui/Modal.jsx';
import { EmptyState, ErrorState, Skeleton } from '../../components/ui/Feedback.jsx';
import { STATUSES } from '../../lib/constants.js';
import { IconClipboard, IconTrash } from '../../components/ui/Icons.jsx';
import ViewToggle from '../../components/ui/ViewToggle.jsx';
import { useViewMode } from '../../hooks/useViewMode.js';
import { formatDate, placeOf } from '../../lib/format.js';
import { StatusBadge, PriorityTag } from '../../components/ui/Badges.jsx';
import { Link } from 'react-router-dom';

export default function MyReports() {
  const toast = useToast();
  const { user } = useAuth();
  const isAdmin = hasRole(user, 'admin');
  const { query, setQuery, reset } = useListQuery({ q: '', status: '', from: '', to: '', sort: 'created_at', dir: 'desc', page: 1 });
  const [search, setSearch] = useSearchBox(query, setQuery);
  const [view, setView] = useViewMode('my-reports', 'list');
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const { data, loading, error, reload } = useApi(
    () => api.get('/reports', { q: query.q, status: query.status, from: query.from, to: query.to, sort: query.sort, dir: query.dir, page: query.page, per_page: PAGE_SIZE }),
    [query.q, query.status, query.from, query.to, query.sort, query.dir, query.page]
  );

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await api.del(`/reports/${toDelete.id}`);
      notifyReportDeleted();
      toast.success('Report deleted.');
      setToDelete(null);
      if (data?.items.length === 1 && query.page > 1) setQuery({ page: query.page - 1 });
      else reload();
    }
    catch (e) { toast.error(e.message); }
    finally { setDeleting(false); }
  };

  const filtered = query.q || query.status || query.from || query.to;
  const columns = [
    { key: 'item', header: 'Report', sortKey: 'item_name', render: (report) => (
      <div className="min-w-[12rem]">
        <Link to={`/reports/${report.id}`} className="font-semibold hover:text-primary">{report.item_name}</Link>
        <p className="text-tiny text-muted">{report.reference_no}</p>
      </div>) },
    { key: 'location', header: 'Location', render: (report) => <span className="text-small">{placeOf(report)}</span> },
    { key: 'status', header: 'Status', sortKey: 'status', render: (report) => <StatusBadge status={report.status} /> },
    { key: 'priority', header: 'Priority', sortKey: 'priority', render: (report) => <PriorityTag priority={report.priority} /> },
    { key: 'submitted', header: 'Submitted', sortKey: 'created_at', render: (report) => formatDate(report.created_at) },
    { key: 'actions', header: 'Actions', className: 'text-right', render: (report) => (
      <button type="button" onClick={() => setToDelete(report)} className="rounded-lg p-2 text-danger-light hover:bg-danger/10" aria-label={`Delete ${report.item_name}`}><IconTrash className="h-4 w-4" /></button>
    ) },
  ];
  const onSort = (key) => setQuery(query.sort === key
    ? { sort: key, dir: query.dir === 'asc' ? 'desc' : 'asc' }
    : { sort: key, dir: key === 'item_name' ? 'asc' : 'desc' });
  return (
    <div className="page">
      <PageHeader title={isAdmin ? 'All reports' : 'My reports'} subtitle={isAdmin ? 'Browse and follow every submitted report.' : 'Browse and follow the reports you filed.'}
        breadcrumbs={[{ label: 'Dashboard', to: isAdmin ? '/admin' : '/dashboard' }, { label: isAdmin ? 'All reports' : 'My reports' }]}
        actions={<ViewToggle value={view} onChange={setView} label="Reports" />}
      />

      <SearchFilterBar value={search} onChange={setSearch} placeholder="Search your reports…" showReset={!!filtered}
        onReset={() => { setSearch(''); reset(); }}>
        <FilterSelect label="Status" placeholder="All statuses" value={query.status} onChange={(v) => setQuery({ status: v })} options={STATUSES.map((s) => ({ value: s, label: s }))} />
        <label className="flex w-full min-w-0 items-center justify-between gap-2 rounded-xl border border-surface-line bg-surface-raised px-3 py-2.5 text-small text-muted">
          From <input type="date" aria-label="Reports from date" value={query.from} onChange={(e) => setQuery({ from: e.target.value })} className="min-w-0 flex-1 bg-transparent text-small text-white" />
        </label>
        <label className="flex w-full min-w-0 items-center justify-between gap-2 rounded-xl border border-surface-line bg-surface-raised px-3 py-2.5 text-small text-muted">
          To <input type="date" aria-label="Reports to date" value={query.to} onChange={(e) => setQuery({ to: e.target.value })} className="min-w-0 flex-1 bg-transparent text-small text-white" />
        </label>
      </SearchFilterBar>

        {view === 'list' ? <>
          <DataTable caption="My reports" columns={columns} rows={data?.items} loading={loading} error={error} onRetry={reload}
            sort={{ key: query.sort, dir: query.dir }} onSort={onSort}
            empty={<EmptyState icon={IconClipboard} title={filtered ? 'No matching reports' : 'No reports yet'}
              hint={filtered ? 'Try a different search or clear the filters.' : 'Reports you file will show up here with their status.'} />} />
          <Pagination pagination={data?.pagination} onPage={(page) => setQuery({ page })} />
        </>
          : error ? <ErrorState message={error.message} onRetry={reload} />
        : loading && !data ? <div className="space-y-3">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-20 w-full rounded-2xl" />)}</div>
        : data.items.length === 0
          ? <EmptyState icon={IconClipboard} title={filtered ? 'No matching reports' : 'No reports yet'}
              hint={filtered ? 'Try a different search or clear the filters.' : 'Reports you file will show up here with their status.'}
              />
          : (
            <>
              <ul className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
                {data.items.map((r) => (
                  <li key={r.id} className="card flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link to={`/reports/${r.id}`} className="font-semibold hover:text-primary">{r.item_name}</Link>
                        <p className="text-tiny text-muted">{r.reference_no} · {formatDate(r.created_at)}</p>
                      </div>
                      <button type="button" onClick={() => setToDelete(r)} className="rounded-lg p-2 text-danger-light hover:bg-danger/10" aria-label={`Delete ${r.item_name}`}><IconTrash className="h-4 w-4" /></button>
                    </div>
                    <p className="text-small text-muted">{placeOf(r)}</p>
                    <div className="mt-auto flex flex-wrap gap-2"><StatusBadge status={r.status} /><PriorityTag priority={r.priority} /></div>
                  </li>
                ))}
              </ul>
              <Pagination pagination={data.pagination} onPage={(p) => setQuery({ page: p })} />
            </>
          )}

      <ConfirmDialog open={!!toDelete} onClose={() => setToDelete(null)} danger loading={deleting} confirmLabel="Delete report"
        title="Delete this report?" message={`“${toDelete?.item_name}” will be removed permanently and cannot be recovered.`} onConfirm={confirmDelete} />
    </div>
  );
}
