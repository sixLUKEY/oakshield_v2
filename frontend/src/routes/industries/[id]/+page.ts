import { error } from '@sveltejs/kit';
import { industries } from '$lib/content';

export const entries = () => industries.map(({ id }) => ({ id }));

export function load({ params }) {
	const industry = industries.find(({ id }) => id === params.id);
	if (!industry) error(404, 'Page not found');
	return { industry };
}
