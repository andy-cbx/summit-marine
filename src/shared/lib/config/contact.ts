const ADDRESS_LINES = [
	'Royal Motor Yacht Club Broken Bay',
	'46 Prince Alfred Parade',
	'Newport NSW 2106',
] as const;

export const CONTACT = {
	phone: {
		display: '0418 260 548',
		href: 'tel:+61418260548',
	},
	email: {
		display: 'service@smrsyd.com',
		href: 'mailto:service@smrsyd.com',
	},
	address: {
		display: ADDRESS_LINES.join(', '),
		lines: ADDRESS_LINES,
		href: `https://maps.google.com/?q=${ADDRESS_LINES.join(', ')}`,
	},
} as const;
