import { Link } from 'react-router';
import type { Route } from './+types/issue-detail';
import pb from '@/lib/pocketbase-client';
import type { Scan } from '@/lib/scans';
import { OUTCOME_ICON, OUTCOME_LABEL } from '@/data/demo-findings';

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
	let scan: Scan;
	try { scan = await pb.collection('scans').getOne<Scan>(params.id); } catch { throw new Response('Not found', { status: 404 }); }
	const finding = scan.findings?.find((f) => f.id === params.issueId);
	if (!finding) throw new Response('Not found', { status: 404 });
	return { scan, finding };
}
clientLoader.hydrate = true as const;
export function HydrateFallback() { return <p role="status">Loading issue…</p>; }
export function meta() { return [{ title: 'Issue details — EqualByte' }]; }

export default function IssueDetail({ loaderData }: Route.ComponentProps) {
	const { scan, finding: f } = loaderData;
	const rows: [string, string | undefined][] = [
		['Outcome', `${OUTCOME_LABEL[f.outcome]}`], ['Page URL', f.page], ['Success criterion', `${f.criterion} — Level ${f.level}`],
		['Affected element', f.element], ['Locator', f.locator], ['Evidence', f.evidence], ['Actual', f.actual], ['Expected', f.expected], ['Detection method', f.method],
	];
	return (
		<>
			<Link to={`/app/scans/${scan.id}`} className="underline">Back to results</Link>
			<h1 className="mt-4 font-display text-4xl font-bold"><span aria-hidden="true">{OUTCOME_ICON[f.outcome]} </span>{f.title}</h1>
			{scan.mode === 'demo' && <p className="mt-3 font-semibold">Demo mode: sample finding, not a real result.</p>}
			<dl className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-[12rem_1fr]">
				{rows.filter(([, v]) => v).map(([k, v]) => (
					<div key={k} className="contents"><dt className="font-semibold">{k}</dt><dd className="break-words">{v}</dd></div>
				))}
			</dl>
			{f.recommendations && <section className="mt-8"><h2 className="font-display text-2xl font-bold">Recommendations</h2><ol className="mt-2 list-decimal pl-6">{f.recommendations.map((r) => <li key={r} className="mt-1">{r}</li>)}</ol></section>}
			{f.codeFix && <section className="mt-8"><h2 className="font-display text-2xl font-bold">Suggested code fix</h2><pre className="mt-2 overflow-x-auto rounded bg-secondary p-4" tabIndex={0} aria-label="Suggested code fix"><code>{f.codeFix}</code></pre></section>}
		</>
	);
}
