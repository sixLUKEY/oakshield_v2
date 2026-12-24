import rawContent from './site.json' with { type: 'json' };
import { usableContact } from './readiness.js';

export type Service = {
	id: string;
	title: string;
	description: string;
	bullets: string[];
	icon: string;
};

export type Industry = {
	id: string;
	name: string;
	title: string;
	summary: string;
	description: string;
	seoDescription: string;
	risks: { title: string; description: string }[];
	services: string[];
	clients: string[];
	questions: { q: string; a: string }[];
};

export const site = rawContent;
export const services: readonly Service[] = site.services;
export const industries: readonly Industry[] = site.industries;

/** Every page that search engines may list once the release checks pass. */
export const publicRoutes: readonly string[] = [
	'/',
	'/services',
	...industries.map((industry) => `/industries/${industry.id}`),
	'/site-visit',
	'/privacy'
];

export function enquiryHref(service: Service): string {
	return `/site-visit?service=${encodeURIComponent(service.id)}`;
}

export function contactIsReady(contact = site.contact): boolean {
	return usableContact(contact);
}

/** The WhatsApp chat address, or undefined until a number is confirmed. Never carries a message. */
export function whatsappHref(contact = site.contact): string | undefined {
	return contactIsReady(contact) && /^\+[1-9]\d{7,14}$/.test(contact.whatsappE164)
		? `https://wa.me/${contact.whatsappE164.slice(1)}`
		: undefined;
}

export function emailHref(service?: Service): string {
	const subject = service ? `Security enquiry: ${service.title}` : 'Security enquiry';
	return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}`;
}
