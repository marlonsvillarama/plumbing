<script>
	import { site } from '#lib/site.js';

	const data = {
		'@context': 'https://schema.org',
		'@type': 'Plumber',
		'@id': site.base + '/#business',
		name: site.name,
		legalName: site.legalName,
		url: site.base + '/',
		logo: site.base + '/assets/img/qps-wordmark.png',
		image: site.base + '/share.jpg',
		telephone: site.phone.e164,
		email: site.email,
		address: {
			'@type': 'PostalAddress',
			streetAddress: site.street,
			addressLocality: site.city,
			addressRegion: site.region,
			addressCountry: site.country
		},
		geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
		hasMap: site.rating.url,
		openingHoursSpecification: [
			{
				'@type': 'OpeningHoursSpecification',
				dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
				opens: site.hours.opens,
				closes: site.hours.closes
			}
		],
		areaServed: [
			{ '@type': 'City', name: 'Palmerston North' },
			{ '@type': 'AdministrativeArea', name: 'Manawatū' }
		],
		knowsAbout: ['Plumbing', 'Gasfitting', 'Drainlaying'],
		sameAs: [site.socials.instagram]
	};
	const json = JSON.stringify(data).replace(/</g, '\\u003c');
</script>

<svelte:head>
	{@html `<script type="application/ld+json">${json}</script>`}
</svelte:head>
