import { useAuth } from '@/hooks/use-auth';
import { usePocketbaseRecords } from '@/hooks/use-pocketbase-records';
import { ScanTable } from '@/components/scan-table';
import type { Scan } from '@/lib/scans';

export function meta() { return [{ title: 'Scan history — EqualByte' }]; }

export default function History() {
	const { isAuthed } = useAuth();
	const s = usePocketbaseRecords<Scan>('scans', { sort: '-created', perPage: 20, enabled: isAuthed });
	return (
		<>
			<h1 className="font-display text-4xl font-bold">Scan history</h1>
			<div className="mt-6">
				{s.isLoading ? <p role="status">Loading…</p> : s.error ? <p role="alert">Error: history could not be loaded.</p>
					: s.records.length === 0 ? <p>No scans yet.</p> : <ScanTable scans={s.records} caption={`All scans, page ${s.page} of ${s.totalPages}`} />}
			</div>
			{s.totalPages > 1 && (
				<nav aria-label="Pagination" className="mt-6 flex gap-3">
					<button className="btn-secondary" disabled={s.page <= 1} onClick={() => s.setPage(s.page - 1)}>Previous page</button>
					<button className="btn-secondary" disabled={s.page >= s.totalPages} onClick={() => s.setPage(s.page + 1)}>Next page</button>
				</nav>
			)}
		</>
	);
}
