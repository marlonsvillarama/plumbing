// The one source for the business's name, address, phone numbers, hours and services (BRIEF.md §2).
// Every page, the footer and the structured data read from here, so the name, address and phone stay consistent.

export const site = {
	name: 'Quality Plumbing Solutions',
	legalName: 'Quality Plumbing Solutions Ltd',
	base: 'https://www.qualityplumbingsolutions.co.nz',
	street: '63A Kelvin Grove Road',
	suburb: 'Kelvin Grove',
	city: 'Palmerston North',
	region: 'Manawatū',
	country: 'NZ',
	phone: { display: '06 354 0880', href: 'tel:+6463540880', e164: '+64 6 354 0880' },
	text: { display: '027 711 9680', href: 'sms:+64277119680', e164: '+64 27 711 9680' },
	email: 'Office@qualityplumbingsolutions.co.nz',
	hours: { display: '7.30am to 5pm, Monday to Friday', short: 'Mon to Fri, 7.30am to 5pm', opens: '07:30', closes: '17:00' },
	socials: {
		instagram: 'https://www.instagram.com/quality_plumbing_solutions_nz/',
		// Client to supply: the exact Facebook page address
		facebook: 'https://www.facebook.com/'
	},
	area: 'Palmerston North and the Manawatū, including rural properties',
	// the pin on the business's Google listing
	geo: { lat: -40.3254468, lng: 175.6409379 },
	map: 'https://www.openstreetmap.org/?mlat=-40.3254468&mlon=175.6409379#map=17/-40.3254468/175.6409379',
	// the Google rating, copied by hand: update it when the score or count changes (last checked: checked)
	rating: {
		score: '5.0',
		count: 12,
		url: 'https://www.google.com/maps/place/Quality+Plumbing+Solutions/@-40.3254468,175.6409379,17z/data=!4m6!3m5!1s0x6309a2af85adf491:0x7ba632de169d05ea!8m2!3d-40.3254468!4d175.6409379!16s%2Fg%2F11s1ssbr9v',
		checked: '2026-12-04'
	}
};

// Emergency rates (BRIEF §2). Client to confirm the figures and whether GST is included before launch.
export const rates = [
	{ name: 'After hours, first hour', note: 'Minimum charge.', value: '$200' },
	{ name: 'After hours, each hour after', note: 'Charged in 15-minute blocks.', value: '$142.50' },
	{ name: 'Public holidays, first hour', note: 'Minimum charge.', value: '$400' },
	{ name: 'Public holidays, each hour after', note: 'Charged in 15-minute blocks.', value: '$200' }
];

export const nav = [
	{ href: '/emergency', label: 'Emergency' },
	{ href: '/about', label: 'About' },
	{ href: '/careers', label: 'Careers' },
	{ href: '/contact', label: 'Contact' }
];

// the Services menu's cards (photo keys from photos.js)
export const services = [
	{ href: '/plumbing-and-gas', label: 'Plumbing & Gas', line: 'Hot water, gas, leaks, renos', photo: 'hotWater' },
	{ href: '/drainage', label: 'Drainage', line: 'New drains, blockages, CCTV', photo: 'trench' },
	{ href: '/rural', label: 'Rural', line: 'Tanks, pumps, water mains', photo: 'quad' },
	{ href: '/commercial', label: 'Commercial', line: 'Builders and developers', photo: 'farmDrain' }
];

export const routes = [
	'/',
	'/plumbing-and-gas',
	'/drainage',
	'/emergency',
	'/rural',
	'/commercial',
	'/about',
	'/careers',
	'/contact',
	'/privacy-policy'
];

// Old Wix addresses, 301 to their new pages (BRIEF §8)
export const redirects = {
	'/plumbingandgas': '/plumbing-and-gas',
	'/basic-01-3': '/rural',
	'/basic-01-4': '/emergency',
	'/basic-01-5': '/contact',
	'/basic-01-6': '/careers',
	'/about-3': '/commercial'
};

export const serviceTypes = [
	'Plumbing repair',
	'Hot water',
	'Gas',
	'Heating',
	'Bathroom or renovation',
	'New build',
	'Drainage',
	'Blocked drain',
	'Rural',
	'Commercial',
	'Something else'
];

// BRIEF §2, regrouped and corrected (roofing and spouting moved out of the blocked-toilet line)
export const plumbingGroups = [
	{
		title: 'New homes and renovations',
		items: ['Plumbing for new builds', 'Bathroom, kitchen and laundry renovations', 'We organise the other trades on renovation jobs']
	},
	{
		title: 'Hot water',
		items: ['Instant hot water systems', 'Cylinder replacement', 'Low-pressure boosting', 'Hot water appliance servicing']
	},
	{
		title: 'Gas',
		items: ['Gas appliance servicing', 'Energy-saving gas space heaters', 'Gas safety certificates']
	},
	{
		title: 'Heating',
		items: ['Solid fuel burners', 'Radiator heating', 'Underfloor heating']
	},
	{
		title: 'Water treatment',
		items: ['UV filtration', 'Water softeners and conditioners']
	},
	{
		title: 'Repairs',
		items: ['Blocked toilets', 'Burst pipes and leak detection', 'Taps and mixers', 'Laundry tubs']
	},
	{
		title: 'Roofing and spouting',
		items: ['Roofing repairs', 'Spouting and downpipe repairs']
	},
	{
		title: 'Appliance installs',
		items: ['Dishwashers', 'Waste disposals', 'Water filters']
	},
	{
		title: 'Inspections and compliance',
		items: ['CCTV pipe inspection', 'Rental property compliance']
	}
];

export const drainageGroups = [
	{
		title: 'New drains, homes and commercial',
		items: [
			'Storm water and sewer connections',
			'Spouting and downpipes',
			'Sumps and pump chambers',
			'Retention tanks and water tanks',
			'Water mains',
			'Soakage pits',
			'Subsoil drainage'
		]
	},
	{
		title: 'Repairs and maintenance',
		items: [
			'Tree-root damage',
			'Replacing old earthenware, ceramic and steel pipe',
			'Gully traps',
			'Driveway channels',
			'CCTV inspection and blockage clearing',
			'Concrete pipe repair'
		]
	}
];

/** @param {string} path */
export const canonical = (path) => site.base + (path === '/' ? '/' : path);
