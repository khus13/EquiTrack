import { Link } from 'react-router-dom';
import { useApi } from '../../hooks/useApi.js';
import { api } from '../../lib/api.js';
import { PageHeader, StatCard } from '../../components/ui/Data.jsx';
import { EmptyState, ErrorState, Skeleton } from '../../components/ui/Feedback.jsx';
import { PriorityTag, StatusBadge } from '../../components/ui/Badges.jsx';
import ReportRow from '../../components/ReportRow.jsx';
import { IconClock, IconWrench, IconCheck, IconAlert, IconCheck as IconDone } from '../../components/ui/Icons.jsx';
import { placeOf, timeAgo } from '../../lib/format.js';

export default function AdminDashboard() {
  const { data, loading, error, reload } = useApi(() => api.get('/stats/dashboard'), []);
  const c = data?.counts;

  return (
    <>
      <PageHeader title="Admin dashboard" subtitle="Everything that needs attention on campus." />

      {error ? <ErrorState message={error.message} onRetry={reload} /> : (
        <>
          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
            <StatCard label="Pending" tone="amber" icon={IconClock} value={c?.Pending} loading={loading} to="/admin/reports?status=Pending" hint="Waiting to be picked up" />
            <StatCard label="In progress" tone="blue" icon={IconWrench} value={c?.['In Progress']} loading={loading} to="/admin/reports?status=In%20Progress" hint="Being repaired" />
            <StatCard label="Solved" tone="green" icon={IconCheck} value={c?.Solved} loading={loading} to="/admin/reports?status=Solved" hint="Fixed and closed" />
            <StatCard label="Urgent & open" tone="red" icon={IconAlert} value={data?.urgent_open} loading={loading} to="/admin/reports?priority=Urgent" hint="Needs attention now" />
          </div>

          <div className="mt-10 grid gap-8 xl:grid-cols-2">
            {/* ---- To Repair ---- */}
            <section aria-labelledby="repair-h" className="card">
              <div className="mb-4 flex items-center justify-between">
                <h2 id="repair-h" className="text-h3">To Repair <span className="text-muted">· most urgent first</span></h2>
              </div>
              {loading ? <div className="space-y-3">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-14 w-full" />)}</div>
                : data.to_repair.length === 0
                  ? <EmptyState icon={IconDone} title="Nothing to repair" hint="All reports are solved. Nice work!" />
                  : (
                    <ol className="space-y-3">
                      {data.to_repair.map((r) => (
                        <li key={r.id}>
                          <Link to={`/admin/reports/${r.id}`} className="flex items-center justify-between gap-4 rounded-xl border border-surface-line bg-surface-sunken/30 px-4 py-4 hover:bg-white/5">
                            <div className="min-w-0">
                              <p className="truncate font-semibold">{r.item_name}</p>
                              <p className="truncate text-small text-muted">{placeOf(r)} · {timeAgo(r.created_at)}</p>
                            </div>
                            <div className="flex shrink-0 flex-col items-end gap-3"><PriorityTag priority={r.priority} /><StatusBadge status={r.status} /></div>
                          </Link>
                        </li>
                      ))}
                    </ol>
                  )}
            </section>

            {/* ---- Recent ---- */}
            <section aria-labelledby="recent-h" className="card">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 id="recent-h" className="text-h3">Latest Reports</h2>
              </div>
              {loading ? <div className="space-y-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-20 w-full rounded-2xl" />)}</div>
                : data.recent.length === 0 ? <EmptyState title="No reports yet" />
                : <ul className="space-y-3">{data.recent.map((r) => <ReportRow key={r.id} report={r} base="/admin/reports" showReporter />)}</ul>}
            </section>
          </div>
        </>
      )}
    </>
  );
}
