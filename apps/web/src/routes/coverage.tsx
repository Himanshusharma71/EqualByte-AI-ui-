import { COVERAGE } from '@/data/coverage';

export function meta() { return [{ title: 'WCAG coverage and limitations — EqualByte' }]; }

const Cell = ({ v }: { v: boolean }) => <td className="p-2"><span aria-hidden="true">{v ? '✓ ' : '✕ '}</span>{v ? 'Yes' : 'No'}</td>;

export default function Coverage() {
	return (
		<>
			<h1 className="font-display text-4xl font-bold">WCAG coverage and limitations</h1>
			<p className="mt-3 max-w-prose">Each stage is tracked separately. Completed test fixtures are not proof of reliable detection on arbitrary websites. No coverage percentage is shown.</p>
			<div className="mt-8 overflow-x-auto">
				<table className="w-full border-collapse text-left">
					<caption className="mb-2 text-left font-semibold">Status per success criterion</caption>
					<thead><tr className="border-b-2 border-primary">
						{['Success criterion', 'Level', 'Test fixtures developed', 'Detector implemented', 'Integrated into URL scanning', 'Manually validated', 'Limitations'].map((h) => <th key={h} scope="col" className="p-2">{h}</th>)}
					</tr></thead>
					<tbody>{COVERAGE.map((r) => (
						<tr key={r.criterion} className="border-b border-primary/20">
							<th scope="row" className="p-2 font-normal">{r.criterion}</th><td className="p-2">{r.level}</td>
							<Cell v={r.fixtures} /><Cell v={r.detector} /><Cell v={r.integrated} /><Cell v={r.validated} /><td className="p-2">{r.note}</td>
						</tr>))}
					</tbody>
				</table>
			</div>
		</>
	);
}
