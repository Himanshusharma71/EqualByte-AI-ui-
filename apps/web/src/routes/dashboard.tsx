import { Link } from 'react-router';
import { useAuth } from '@/hooks/use-auth';
import { usePocketbaseRecords } from '@/hooks/use-pocketbase-records';
import { ScanTable } from '@/components/scan-table';
import type { Scan } from '@/lib/scans';

export function meta() {
	return [{ title: 'Dashboard — EqualByte' }];
}

export default function Dashboard() {
	const { isAuthed } = useAuth();
	const scans = usePocketbaseRecords<Scan>('scans', { sort: '-created', perPage: 5, enabled: isAuthed });
	return (
		<>
			<h1 className="font-display text-4xl font-bold">Dashboard</h1>
			<p className="mt-3 max-w-prose">Run WCAG 2.2 checks against implemented rules. Automated results never prove full conformance.</p>
			<Link to="/app/new" className="btn-primary mt-6">Start a new scan</Link>
			<section aria-labelledby="recent" className="mt-12">
				<h2 id="recent" className="font-display text-2xl font-bold">Recent scans</h2>
				<div className="mt-4">
					{scans.isLoading ? <p role="status">Loading scans…</p>
						: scans.error ? <p role="alert"><span aria-hidden="true">! </span>Error: scans could not be loaded. <button className="underline" onClick={() => scans.reload()}>Try again</button></p>
						: scans.records.length === 0 ? <p>No scans yet. Start your first scan to see findings here.</p>
						: <ScanTable scans={scans.records} caption="Your five most recent scans" />}
				</div>
			</section>
		</>
	);
}
