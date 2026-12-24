/** @param {{status: string, phoneE164: string, email: string}} contact */
export function usableContact(contact) {
	return (
		contact.status === 'live' &&
		/^\+[1-9]\d{7,14}$/.test(contact.phoneE164) &&
		/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email) &&
		!/@(?:.*\.)?(?:example\.(?:com|org|net)|example|invalid|test)$/i.test(contact.email)
	);
}

/** @param {string} value */
export function productionOrigin(value) {
	try {
		const url = new URL(value);
		if (
			url.protocol !== 'https:' ||
			url.username ||
			url.password ||
			url.pathname !== '/' ||
			url.search ||
			url.hash ||
			/^(?:localhost|127\.|\[::1\])/.test(url.hostname) ||
			/(?:^|\.)(?:example\.(?:com|org|net)|example|invalid|test)$/.test(url.hostname)
		)
			return undefined;
		return url.origin;
	} catch {
		return undefined;
	}
}

/** @param {{contact: {status: string, phoneE164: string, email: string}, release: {productionUrl: string, contentApproved: boolean, imageRightsConfirmed: boolean}}} content */
export function releaseIssues(content) {
	const issues = [];
	if (!usableContact(content.contact))
		issues.push(
			'Replace sample contact details with verified destinations and set contact.status to live.'
		);
	if (!productionOrigin(content.release.productionUrl))
		issues.push('Set release.productionUrl to the confirmed HTTPS production origin.');
	if (!content.release.contentApproved)
		issues.push(
			'Review the company, geography, service capabilities and metadata; then set release.contentApproved to true.'
		);
	if (!content.release.imageRightsConfirmed)
		issues.push(
			'Confirm rights to the existing photographs and set release.imageRightsConfirmed to true.'
		);
	return issues;
}
