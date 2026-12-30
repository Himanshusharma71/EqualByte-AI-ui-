export type CoverageRow = {
	criterion: string;
	level: string;
	fixtures: boolean;
	detector: boolean;
	integrated: boolean;
	validated: boolean;
	note: string;
};

/** Honest status: no live scanner is connected yet, so nothing is integrated or validated. */
export const COVERAGE: CoverageRow[] = [
	{ criterion: '1.1.1 Non-text Content', level: 'A', fixtures: false, detector: false, integrated: false, validated: false, note: 'Alt presence can be automated; equivalence always needs human review.' },
	{ criterion: '1.2.2 Captions (Prerecorded)', level: 'A', fixtures: false, detector: false, integrated: false, validated: false, note: 'Caption presence never establishes accuracy, completeness or synchronization.' },
	{ criterion: '1.4.3 Contrast (Minimum)', level: 'AA', fixtures: false, detector: false, integrated: false, validated: false, note: 'Text over images and gradients needs manual review.' },
	{ criterion: '2.4.3 Focus Order', level: 'A', fixtures: false, detector: false, integrated: false, validated: false, note: 'Meaningful order requires human judgement.' },
	{ criterion: '2.4.11 Focus Not Obscured (Minimum)', level: 'AA', fixtures: false, detector: false, integrated: false, validated: false, note: 'Planned.' },
	{ criterion: '3.1.1 Language of Page', level: 'A', fixtures: false, detector: false, integrated: false, validated: false, note: 'Correctness of the declared language needs review.' },
	{ criterion: '3.3.2 Labels or Instructions', level: 'A', fixtures: false, detector: false, integrated: false, validated: false, note: 'Label adequacy needs review.' },
];
