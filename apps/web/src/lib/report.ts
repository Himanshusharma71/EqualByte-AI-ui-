import { OUTCOME_LABEL } from '@/data/demo-findings';
import type { Scan } from '@/lib/scans';

const esc = (s = '') => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

function download(name: string, body: string, type: string) {
	const a = document.createElement('a');
	a.href = URL.createObjectURL(new Blob([body], { type }));
	a.download = name;
	a.click();
	URL.revokeObjectURL(a.href);
}

export function downloadJson(scan: Scan) {
	download(`equalbyte-${scan.id}.json`, JSON.stringify({ url: scan.url, mode: scan.mode, created: scan.created, findings: scan.findings }, null, 2), 'application/json');
}

export function downloadHtml(scan: Scan) {
	const items = (scan.findings ?? []).map((f) => `<section><h2>${esc(f.title)}</h2><dl><dt>Outcome</dt><dd>${OUTCOME_LABEL[f.outcome]}</dd><dt>Criterion</dt><dd>${esc(f.criterion)} (Level ${f.level})</dd><dt>Locator</dt><dd><code>${esc(f.locator)}</code></dd><dt>Evidence</dt><dd>${esc(f.evidence)}</dd><dt>Actual</dt><dd>${esc(f.actual)}</dd><dt>Expected</dt><dd>${esc(f.expected)}</dd><dt>Method</dt><dd>${f.method}</dd></dl>${f.recommendations ? `<h3>Recommendations</h3><ol>${f.recommendations.map((r) => `<li>${esc(r)}</li>`).join('')}</ol>` : ''}</section>`).join('');
	download(`equalbyte-${scan.id}.html`, `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>EqualByte report — ${esc(scan.url)}</title></head><body><main><h1>Accessibility report: ${esc(scan.url)}</h1>${scan.mode === 'demo' ? '<p><strong>Demo mode: sample data, not real results.</strong></p>' : ''}<p>Automated results do not prove WCAG conformance.</p>${items}</main></body></html>`, 'text/html');
}
