import { useApi } from '../../hooks/useApi.js';
import { api } from '../../lib/api.js';
import { PageHeader, StatCard } from '../../components/ui/Data.jsx';
import { ErrorState } from '../../components/ui/Feedback.jsx';
import { hoursToText } from '../../lib/format.js';
import { IconClipboard, IconClock, IconWrench, IconCheck } from '../../components/ui/Icons.jsx';
import { DistributionChart, ReportsByMonthChart } from '../../components/ui/StatisticsCharts.jsx';

export default function Statistics() {
  const { data: d, loading, error, reload } = useApi(() => api.get('/stats/overview'), []);
  if (error) return <ErrorState message={error.message} onRetry={reload} />;
  return (
    <>
      <PageHeader title="Reports & statistics" subtitle="System-wide numbers for the whole campus." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total reports" tone="lime" icon={IconClipboard} value={d?.status_counts.total} loading={loading} />
        <StatCard label="Pending" tone="amber" icon={IconClock} value={d?.status_counts.Pending} loading={loading} />
        <StatCard label="In progress" tone="blue" icon={IconWrench} value={d?.status_counts['In Progress']} loading={loading} />
        <StatCard label="Solved" tone="green" icon={IconCheck} value={d?.status_counts.Solved} loading={loading} hint={d ? `Avg. time to solve: ${hoursToText(d.avg_resolution_hours)}` : undefined} />
      </div>

      {loading && !d ? (
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {[0, 1, 2, 3].map((item) => <div key={item} className="card h-72 animate-pulse bg-surface-sunken" />)}
        </div>
      ) : d && (
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="card lg:col-span-2" aria-labelledby="m-h">
            <div className="mb-4">
              <h2 id="m-h" className="text-h3">Reports per month</h2>
              <p className="mt-1 text-small text-muted">Select a bar to open the matching report list. Use the legend to show or hide a series.</p>
            </div>
            <ReportsByMonthChart items={d.monthly} />
          </section>

          <ChartCard title="By category" items={d.by_category} />
          <ChartCard title="By priority" items={d.by_priority} color="blue" />
          <ChartCard title="By campus" items={d.by_campus} color="blue" />
          <ChartCard title="Top buildings" items={d.by_building} color="blue" />
          <ChartCard title="By damage type" items={d.by_damage} />
          <ChartCard title="Equipment condition" items={d.equipment_by_status} color="blue" />
          <ChartCard title="Users by role" items={d.users_by_role} />
        </div>
      )}
    </>
  );
}

function ChartCard({ title, items, color = 'green' }) {
  return (
    <section className="card min-w-0">
      <h2 className="mb-4 text-h3">{title}</h2>
      {items.length ? <DistributionChart title={title} items={items} color={color} />
        : <p className="py-8 text-small text-muted">No data yet.</p>}
    </section>
  );
}
