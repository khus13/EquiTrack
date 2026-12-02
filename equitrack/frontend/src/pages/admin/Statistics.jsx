import { useState } from 'react';
import { useApi } from '../../hooks/useApi.js';
import { api } from '../../lib/api.js';
import { PageHeader, StatCard } from '../../components/ui/Data.jsx';
import { ErrorState } from '../../components/ui/Feedback.jsx';
import { hoursToText } from '../../lib/format.js';
import { IconClipboard, IconClock, IconWrench, IconCheck } from '../../components/ui/Icons.jsx';
import { DistributionChart, ReportsByMonthChart } from '../../components/ui/StatisticsCharts.jsx';

export default function Statistics() {
  const { data: d, loading, error, reload } = useApi(() => api.get('/stats/overview'), []);
  const charts = d ? [
    {
      title: 'Reports per month',
      description: 'Select a bar to open matching reports. Use the legend to show or hide a series.',
      content: d.monthly?.length
        ? <ReportsByMonthChart items={d.monthly} />
        : <p className="py-8 text-small text-muted">No data yet.</p>,
    },
    ...[
      ['By category', d.by_category],
      ['By priority', d.by_priority, 'blue'],
      ['By campus', d.by_campus, 'blue'],
      ['Top buildings', d.by_building, 'blue'],
      ['By damage type', d.by_damage],
      ['Equipment condition', d.equipment_by_status, 'blue'],
      ['Users by role', d.users_by_role],
    ].map(([title, items, color = 'green']) => ({
      title,
      content: items?.length
        ? <DistributionChart title={title} items={items} color={color} />
        : <p className="py-8 text-small text-muted">No data yet.</p>,
    })),
  ] : [];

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
        <div className="card mt-8 h-[26rem] animate-pulse bg-surface-sunken" />
      ) : d && (
        <ChartCarousel charts={charts} />
      )}
    </>
  );
}

function ChartCarousel({ charts }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = charts[activeIndex];

  return (
    <section className="card mt-8 min-w-0" aria-label="Report statistics charts">
      <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-h3">{active.title}</h2>
          <p className="mt-1 text-small text-muted">Hover over or select a dot to switch charts.</p>
          {active.description && <p className="mt-1 text-small text-muted">{active.description}</p>}
        </div>
        <span className="shrink-0 rounded-full bg-surface-sunken px-3 py-1 text-tiny text-muted">
          {activeIndex + 1} / {charts.length}
        </span>
      </header>

      <div key={activeIndex} className="flex min-h-[20rem] min-w-0 items-center">
        <div className="w-full min-w-0">{active.content}</div>
      </div>

      <div role="group" aria-label="Choose a statistics chart" className="mt-4 flex items-center justify-center gap-2 border-t border-surface-line pt-4">
        {charts.map((chart, index) => (
          <button
            key={chart.title}
            type="button"
            title={chart.title}
            aria-label={`Show ${chart.title} chart`}
            aria-pressed={index === activeIndex}
            onMouseEnter={() => setActiveIndex(index)}
            onFocus={() => setActiveIndex(index)}
            onClick={() => setActiveIndex(index)}
            className="group inline-flex h-8 w-8 items-center justify-center rounded-full"
          >
            <span className={`h-2.5 w-2.5 rounded-full transition-all duration-200 ${index === activeIndex ? 'scale-110 bg-accent ring-4 ring-accent/15' : 'bg-muted/50 group-hover:bg-accent'}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
