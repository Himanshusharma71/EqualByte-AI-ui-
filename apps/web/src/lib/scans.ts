import type { RecordModel } from 'pocketbase';
import type { Finding } from '@/data/demo-findings';

export type Scan = RecordModel & {
	url: string;
	status: 'queued' | 'running' | 'completed' | 'failed';
	mode: 'demo' | 'live';
	findings: Finding[] | null;
	error: string;
	created: string;
};

export function countBy(findings: Finding[] | null) {
	const c = { issue: 0, passed: 0, manual: 0, na: 0, error: 0, untested: 0 };
	for (const f of findings ?? []) c[f.outcome]++;
	return c;
}

export function fmtDate(iso: string) {
	return new Date(iso.replace(' ', 'T')).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';
}

/** Blocks localhost, private and link-local ranges, and metadata hosts (client-side pre-check; the scanner must re-check after DNS and redirects). */
export function validateScanUrl(raw: string): string | null {
	if (!raw.trim()) return 'Enter a website address, for example https://example.com.';
	let u: URL;
	try { u = new URL(raw.trim()); } catch { return 'Enter a full address starting with https:// or http://.'; }
	if (!['http:', 'https:'].includes(u.protocol)) return 'Only http and https addresses can be scanned.';
	const h = u.hostname.toLowerCase();
	if (h === 'localhost' || h.endsWith('.local') || h.endsWith('.internal') || h === 'metadata.google.internal' || /^(127\.|10\.|192\.168\.|169\.254\.|0\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h) || h.startsWith('[')) {
		return 'Private network, localhost and cloud metadata addresses cannot be scanned. Enter a public website address.';
	}
	return null;
}
