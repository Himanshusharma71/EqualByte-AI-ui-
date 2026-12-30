import { Link } from 'react-router';
import { countBy, fmtDate, type Scan } from '@/lib/scans';

export function ScanTable({ scans, caption }: { scans: Scan[]; caption: string }) {
	return (
		<div className="overflow-x-auto">
			<table className="w-full border-collapse text-left">
				<caption className="mb-2 text-left font-semibold">{caption}</caption>
				<thead>
					<tr className="border-b-2 border-primary">
						<th scope="col" className="p-2">Website</th>
						<th scope="col" className="p-2">Date</th>
						<th scope="col" className="p-2">Status</th>
						<th scope="col" className="p-2">Detected issues</th>
						<th scope="col" className="p-2">Needs review</th>
					</tr>
				</thead>
				<tbody>
					{scans.map((s) => {
						const c = countBy(s.findings);
						return (
							<tr key={s.id} className="border-b border-primary/20">
								<th scope="row" className="p-2 font-normal"><Link className="underline break-all" to={`/app/scans/${s.id}`}>{s.url}</Link>{s.mode === 'demo' && <span className="ml-2 text-sm">(Demo data)</span>}</th>
								<td className="p-2">{fmtDate(s.created)}</td>
								<td className="p-2 capitalize">{s.status}</td>
								<td className="p-2">{c.issue}</td>
								<td className="p-2">{c.manual}</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}
