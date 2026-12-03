import { useState } from 'react';
import { useApi } from '../../hooks/useApi.js';
import { Link } from 'react-router-dom';
import { api, notifyReportDeleted } from '../../lib/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { StatCard, PageHeader } from '../../components/ui/Data.jsx';
import { EmptyState, ErrorState, Skeleton } from '../../components/ui/Feedback.jsx';
import ReportRow from '../../components/ReportRow.jsx';
import { ConfirmDialog } from '../../components/ui/Modal.jsx';
import { IconClock, IconWrench, IconCheck, IconClipboard, IconTrash } from '../../components/ui/Icons.jsx';

export default function UserDashboard() {
  const { user } = useAuth();
  const toast = useToast();
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const { data, loading, error, reload } = useApi(() => api.get('/stats/me'), []);

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await api.del(`/reports/${toDelete.id}`);
      notifyReportDeleted();
      toast.success('Report deleted.');
      setToDelete(null);
      reload();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="page">
      <PageHeader title={`Hello, ${user.first_name}!`} subtitle="Here is what is happening with your reports."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Pending" tone="amber" icon={IconClock} value={data?.counts.Pending} loading={loading} to="/reports?status=Pending" hint="Waiting to be picked up" />
        <StatCard label="In progress" tone="blue" icon={IconWrench} value={data?.counts['In Progress']} loading={loading} to="/reports?status=In%20Progress" hint="Being repaired" />
        <StatCard label="Solved" tone="green" icon={IconCheck} value={data?.counts.Solved} loading={loading} to="/reports?status=Solved" hint="Fixed and closed" />
      </div>

      <section className="mt-10" aria-labelledby="recent-h">
        <div className="mb-4 flex items-center justify-between">
          <h2 id="recent-h">Recent reports</h2>
          <Link to="/reports" className="text-sm font-semibold text-accent hover:underline">View all</Link>
        </div>
        {error ? <ErrorState message={error.message} onRetry={reload} />
          : loading ? <div className="space-y-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-20 w-full rounded-2xl" />)}</div>
          : data.recent.length === 0
            ? <EmptyState icon={IconClipboard} title="No reports yet" hint="Use the File a report link in the navigation to get started." />
            : <ul className="space-y-3">{data.recent.map((r) => (
              <ReportRow key={r.id} report={r} actions={
                <button type="button" onClick={() => setToDelete(r)} className="rounded-lg p-2 text-danger-light hover:bg-danger/10"
                  aria-label={`Delete ${r.item_name}`} title="Delete report">
                  <IconTrash className="h-4 w-4" />
                </button>
              } />
            ))}</ul>}
      </section>
      <ConfirmDialog open={!!toDelete} onClose={() => setToDelete(null)} danger loading={deleting} confirmLabel="Delete report"
        title="Delete this report?" message={`“${toDelete?.item_name}” will be removed permanently and cannot be recovered.`} onConfirm={confirmDelete} />
    </div>
  );
}
