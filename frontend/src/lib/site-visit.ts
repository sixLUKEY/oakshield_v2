import { site, services, industries } from '$lib/content';

export type Question = {
	id: string;
	label: string;
	title: string;
	hint?: string;
	multiple?: boolean;
	options: string[];
};
export type Answers = Record<string, string[]>;

export const UNSURE = 'I am not sure yet';
export const ELSEWHERE = 'Somewhere else';

export const questions: readonly Question[] = [
	{
		id: 'site',
		label: 'Site',
		title: 'What kind of site is it?',
		options: [...industries.map(({ name }) => name), 'An event', 'Something else', UNSURE]
	},
	{
		id: 'area',
		label: 'Area',
		title: 'Where is it?',
		options: ['Atlantis or Mamre', 'Cape Town', 'West Coast', ELSEWHERE]
	},
	{
		id: 'cover',
		label: 'Cover',
		title: 'When do you need cover?',
		hint: 'Choose all that apply.',
		multiple: true,
		options: ['Nights', 'Weekends', 'Weekdays', 'Holidays or a shutdown', 'One event', UNSURE]
	},
	{
		id: 'start',
		label: 'Start',
		title: 'When should it start?',
		options: ['As soon as possible', 'In the next month', 'Later', UNSURE]
	},
	{
		id: 'reply',
		label: 'Reply by',
		title: 'How should we reply?',
		options: ['Phone call', ...(site.contact.whatsappE164 ? ['WhatsApp'] : []), 'Email']
	}
];

/** Keeps only answers that match the current questions, so old or edited storage is harmless. */
export function cleanAnswers(value: unknown): Answers {
	const source = value && typeof value === 'object' ? (value as Record<string, unknown>) : {};
	const answers: Answers = {};
	for (const { id, options, multiple } of questions) {
		const given = source[id];
		const known = Array.isArray(given) ? options.filter((option) => given.includes(option)) : [];
		if (known.length) answers[id] = multiple ? known : known.slice(0, 1);
	}
	return answers;
}

/** "I am not sure yet" replaces other choices, and any other choice replaces it. */
export function choose(question: Question, current: string[], option: string, on: boolean) {
	if (!question.multiple) return [option];
	if (!on) return current.filter((value) => value !== option);
	if (option === UNSURE) return [UNSURE];
	return question.options.filter(
		(value) => value !== UNSURE && (value === option || current.includes(value))
	);
}

export function summary(answers: Answers, serviceId?: string | null): string {
	const service = services.find(({ id }) => id === serviceId);
	return [
		'Site visit request',
		...(service ? [`Service: ${service.title}`] : []),
		...questions.map(({ id, label }) => `${label}: ${answers[id]?.join(', ') ?? UNSURE}`)
	].join('\n');
}
