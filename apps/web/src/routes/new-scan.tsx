import { useState } from 'react';
import { useNavigate } from 'react-router';
import pb from '@/lib/pocketbase-client';
import { validateScanUrl } from '@/lib/scans';
import { demoFindings } from '@/data/demo-findings';

export function meta() {
	return [{ title: 'New scan — EqualByte' }];
}

export default function NewScan() {
	const [url, setUrl] = useState('');
	const [error, setError] = useState<string | null>(null);
	const [busy, setBusy] = useState(false);
	const navigate = useNavigate();

	async function onSubmit(e: React.FormEvent) {
		e.preventDefault();
		const v = validateScanUrl(url);
		setError(v);
		if (v) { document.getElementById('url')?.focus(); return; }
		setBusy(true);
		try {
			const rec = await pb.collection('scans').create({
				url: url.trim(), status: 'completed', mode: 'demo', findings: demoFindings(url.trim()), owner: pb.authStore.record?.id,
			});
			navigate(`/app/scans/${rec.id}`);
		} catch {
			setError('The scan could not be started. Check your connection and try again.');
			setBusy(false);
		}
	}

	return (
		<>
			<h1 className="font-display text-4xl font-bold">New scan</h1>
			<div className="mt-6 max-w-prose rounded border-2 border-primary p-4" role="note">
				<p className="font-semibold"><span aria-hidden="true">ⓘ </span>Demo mode</p>
				<p className="mt-1">The live browser scanner is not connected yet. Scans currently produce clearly labelled <strong>sample data</strong>, not real results for the address you enter.</p>
			</div>
			<form noValidate onSubmit={onSubmit} className="mt-8 max-w-xl">
				<label htmlFor="url" className="block font-semibold">Website address <span>(required)</span></label>
				<p id="url-hint" className="mt-1 text-sm">Full public address, for example https://example.com. Only the single public page is checked; pages behind a login are not accessible to the scanner.</p>
				<input id="url" name="url" type="url" inputMode="url" autoComplete="url" required aria-required="true"
					aria-invalid={error ? true : undefined} aria-describedby={`url-hint${error ? ' url-error' : ''}`}
					value={url} onChange={(e) => setUrl(e.target.value)} className="field mt-2" />
				{error && <p id="url-error" className="mt-2 font-semibold"><span aria-hidden="true">✕ </span>Error: {error}</p>}
				<button type="submit" disabled={busy} className="btn-primary mt-6">{busy ? 'Starting…' : 'Start Scan'}</button>
				<p role="status" className="sr-only">{busy ? 'Scan starting' : ''}</p>
			</form>
			<section aria-labelledby="scope" className="mt-12 max-w-prose">
				<h2 id="scope" className="font-display text-2xl font-bold">Scope of checks</h2>
				<p className="mt-2">Workflow: URL → browser rendering → rule evaluation → findings → recommendations → report. Only implemented rules are evaluated; see WCAG coverage for status. Many criteria need human review.</p>
			</section>
		</>
	);
}
