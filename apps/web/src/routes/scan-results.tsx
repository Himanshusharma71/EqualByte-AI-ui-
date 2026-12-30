import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import type { Route } from './+types/scan-results';
import pb from '@/lib/pocketbase-client';
import { countBy, fmtDate, type Scan } from '@/lib/scans';
import { OUTCOME_ICON, OUTCOME_LABEL, type Outcome } from '@/data/demo-findings';
import { FindingCounts } from '@/components/finding-counts';
import { downloadHtml, downloadJson } from '@/lib/report';

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
	try {
		return { scan: await pb.collection('scans').getOne<Scan>(params.id) };
	} catch {
		throw new Response('Scan not found', { status: 404 });
	}
}
clientLoader.hydrate = true as const;
export function HydrateFallback() { return <p role="status">Loading scan…</p>; }
export function meta() { return [{ title: 'Scan results — EqualByte' }]; }

export default function ScanResults({ loaderData }: Route.ComponentProps) {
	const { scan } = loaderData;
	const [outcome, setOutcome] = useState('all');
	const [criterion, setCriterion] = useState('all');
	const findings = scan.findings ?? [];
	const criteria = useMemo(() => [...new Set(findings.map((f) => f.criterion))], [findings]);
	const shown = findings.filter((f) => (outcome === 'all' || f.outcome === outcome) && (criterion === 'all' || f.criterion === criterion));

	return (
		<>
			<h1 className="font-display text-4xl font-bold break-all">Results: {scan.url}</h1>
			<p className="mt-2">Scanned {fmtDate(scan.created)} · Status: <span className="capitalize">{scan.status}</span></p>
			{scan.mode === 'demo' && <p className="mt-4 rounded border-2 border-primary p-3 font-semibold"><span aria-hidden="true">ⓘ </span>Demo mode: these are sample findings, not real results for this website.</p>}
			<p role="status" className="sr-only">Scan {scan.status}. {shown.length} results shown.</p>
			<div className="mt-6"><FindingCounts counts={countBy(findings)} /></div>
			<p className="mt-3 text-sm">No overall score is given: automated checks cannot establish WCAG conformance.</p>
			<div className="mt-6 flex flex-wrap gap-3">
				<button className="btn-secondary" onClick={() => downloadHtml(scan)}>Download HTML report</button>
				<button className="btn-secondary" onClick={() => downloadJson(scan)}>Download JSON report</button>
			</div>
			<fieldset className="mt-8 flex flex-wrap gap-6">
				<legend className="font-semibold">Filter results</legend>
				<div><label htmlFor="f-out" className="block">Finding type</label>
					<select id="f-out" className="field" value={outcome} onChange={(e) => setOutcome(e.target.value)}>
						<option value="all">All types</option>
						{(Object.keys(OUTCOME_LABEL) as Outcome[]).map((o) => <option key={o} value={o}>{OUTCOME_LABEL[o]}</option>)}
					</select></div>
				<div><label htmlFor="f-crit" className="block">Success criterion</label>
					<select id="f-crit" className="field" value={criterion} onChange={(e) => setCriterion(e.target.value)}>
						<option value="all">All criteria</option>
						{criteria.map((c) => <option key={c}>{c}</option>)}
					</select></div>
			</fieldset>
			<h2 className="mt-8 font-display text-2xl font-bold">Findings ({shown.length})</h2>
			{shown.length === 0 ? <p className="mt-3">No findings match these filters.</p> : (
				<ul className="mt-4 divide-y divide-primary/20 border-y border-primary/20">
					{shown.map((f) => (
						<li key={f.id} className="py-4">
							<p className="text-sm font-semibold"><span aria-hidden="true">{OUTCOME_ICON[f.outcome]} </span>{OUTCOME_LABEL[f.outcome]} · {f.criterion} (Level {f.level}) · {f.method}</p>
							<Link to={`/app/scans/${scan.id}/issues/${f.id}`} className="mt-1 inline-block text-lg underline">{f.title}</Link>
						</li>
					))}
				</ul>
			)}
		</>
	);
}
