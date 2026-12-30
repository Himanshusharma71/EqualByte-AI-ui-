import { OUTCOME_ICON, OUTCOME_LABEL, type Outcome } from '@/data/demo-findings';

export function FindingCounts({ counts }: { counts: Record<Outcome, number> }) {
	return (
		<dl className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
			{(Object.keys(OUTCOME_LABEL) as Outcome[]).map((o) => (
				<div key={o} className="flex gap-1">
					<dt><span aria-hidden="true">{OUTCOME_ICON[o]} </span>{OUTCOME_LABEL[o]}:</dt>
					<dd className="font-semibold">{counts[o]}</dd>
				</div>
			))}
		</dl>
	);
}
