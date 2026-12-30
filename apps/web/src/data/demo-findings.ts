export type Outcome = 'issue' | 'passed' | 'manual' | 'na' | 'error' | 'untested';

export type Finding = {
	id: string;
	outcome: Outcome;
	title: string;
	page: string;
	criterion: string;
	level: 'A' | 'AA' | 'AAA';
	element?: string;
	locator?: string;
	evidence?: string;
	actual?: string;
	expected?: string;
	recommendations?: string[];
	codeFix?: string;
	method: 'automated' | 'human confirmation required';
};

export const OUTCOME_LABEL: Record<Outcome, string> = {
	issue: 'Detected issue',
	passed: 'Passed implemented check',
	manual: 'Needs manual review',
	na: 'Not applicable',
	error: 'Execution error',
	untested: 'Not tested',
};

export const OUTCOME_ICON: Record<Outcome, string> = {
	issue: '✕',
	passed: '✓',
	manual: '?',
	na: '–',
	error: '!',
	untested: '○',
};

/** Sample data for demo mode only. Never represents a real scan of the submitted URL. */
export function demoFindings(url: string): Finding[] {
	return [
		{
			id: 'f1', outcome: 'issue', title: 'Form input has no visible label', page: url,
			criterion: '3.3.2 Labels or Instructions', level: 'A',
			element: '<input type="tel" placeholder="Mobile">', locator: 'form#signup > input[name="mobile"]',
			evidence: 'No <label> element references the input; no aria-labelledby present.',
			actual: 'The mobile-number input has no visible label.',
			expected: 'A visible label identifies the field’s purpose.',
			recommendations: [
				'Add a visible <label> containing “Enter Mobile Number”.',
				'Give the input a unique id.',
				'Match the label’s for attribute to the input’s id.',
			],
			codeFix: '<label for="mobile">Enter Mobile Number</label>\n<input id="mobile" name="mobile" type="tel" autocomplete="tel">',
			method: 'automated',
		},
		{
			id: 'f2', outcome: 'issue', title: 'Text contrast below 4.5:1', page: url,
			criterion: '1.4.3 Contrast (Minimum)', level: 'AA',
			element: '<p class="hint">', locator: 'main .hint',
			evidence: 'Foreground #9AA0A6 on #FFFFFF = 2.6:1 at 14px regular.',
			actual: 'Hint text has a contrast ratio of 2.6:1.',
			expected: 'Normal-size text has a contrast ratio of at least 4.5:1.',
			recommendations: ['Darken the text color to at least #595959 on white.', 'Re-check every hover and focus state of the element.'],
			codeFix: '.hint { color: #595959; }',
			method: 'automated',
		},
		{
			id: 'f3', outcome: 'manual', title: 'Image alternative may not be equivalent', page: url,
			criterion: '1.1.1 Non-text Content', level: 'A',
			element: '<img src="chart.png" alt="chart">', locator: 'section#results img',
			evidence: 'Alt text present (“chart”) but meaning cannot be verified automatically.',
			actual: 'The alt text is a generic word.',
			expected: 'The alternative conveys the same information as the image.',
			recommendations: ['Have a reviewer confirm what the chart communicates.', 'Describe the key data or link to a data table.'],
			method: 'human confirmation required',
		},
		{ id: 'f4', outcome: 'passed', title: 'Page has a language attribute', page: url, criterion: '3.1.1 Language of Page', level: 'A', locator: 'html[lang]', evidence: 'lang="en" found.', method: 'automated' },
		{ id: 'f5', outcome: 'na', title: 'No video or audio elements found', page: url, criterion: '1.2.2 Captions (Prerecorded)', level: 'A', method: 'automated' },
		{ id: 'f6', outcome: 'error', title: 'Focus-order check timed out', page: url, criterion: '2.4.3 Focus Order', level: 'A', evidence: 'Worker exceeded 30s limit. This criterion is NOT passed.', method: 'automated' },
		{ id: 'f7', outcome: 'untested', title: 'Focus Not Obscured has no implemented detector', page: url, criterion: '2.4.11 Focus Not Obscured (Minimum)', level: 'AA', method: 'human confirmation required' },
	];
}
