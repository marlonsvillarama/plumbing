<script>
	import Seo from '#lib/components/Seo.svelte';
	import PageHead from '#lib/components/PageHead.svelte';
	import Groups from '#lib/components/Groups.svelte';
	import PhotoGrid from '#lib/components/PhotoGrid.svelte';
	import Faq from '#lib/components/Faq.svelte';
	import CtaBlock from '#lib/components/CtaBlock.svelte';
	import { plumbingGroups } from '#lib/site.js';
	import { photos } from '#lib/photos.js';
</script>

<Seo
	title="Plumber & Gasfitter Palmerston North | Hot Water, Gas, Bathrooms | QPS"
	description="No hot water, a leak or a blocked toilet? Plumbing and gasfitting in Palmerston North: hot water, gas heaters, gas certificates, bathrooms, heating and repairs."
	path="/plumbing-and-gas"
/>

<PageHead
	eyebrow="Plumbing & Gas"
	title="Plumbers and gasfitters in Palmerston North"
	lead="No hot water? A leak under the sink, a blocked toilet or a gas heater due for a service? We fix it, and we plumb new homes and renovations too."
	photo={photos.bathroom}
/>

<section class="section section--flow ground-surface" id="services" aria-labelledby="services-h">
	<div class="wrap">
		<div class="section-head">
			<h2 id="services-h">Plumbing and gas services</h2>
			<p>For homes, rentals and businesses across Palmerston North and the Manawatū.</p>
		</div>
		<Groups groups={plumbingGroups} />
	</div>
</section>

<section class="section section--flow" id="work" aria-labelledby="work-h">
	<div class="wrap">
		<div class="section-head">
			<h2 id="work-h">Recent plumbing and gas jobs</h2>
		</div>
		<PhotoGrid items={[photos.plumber, photos.hotWater, photos.bath]} />
	</div>
</section>

<Faq
	items={[
		{ q: 'Do you take small plumbing jobs?', a: 'Yes: blocked toilets, burst pipes, leaks, taps, dishwasher and laundry tub installs, and spouting repairs.' },
		{ q: 'My hot water has run out. Can you replace the cylinder?', a: 'Yes. We replace electric and gas cylinders, fit instant gas hot water, and boost low-pressure systems.' },
		{ q: 'Do you do gas safety certificates for rentals?', a: 'Yes. We do rental property compliance work and issue gas safety certificates.' },
		{ q: 'Do you install heating and gas heaters?', a: 'We install solid fuel burners, radiator and underfloor heating, and energy-saving gas space heaters.' },
		{ q: 'Can you organise the other trades on a renovation?', a: 'Yes. On bathroom, kitchen and laundry renovations we can coordinate the other trades for you.' },
		{ q: 'Do you install water filters and softeners?', a: 'Yes: UV filtration, water softeners and conditioners, and under-sink filters.' }
	]}
/>

<CtaBlock heading="Book a plumber or gasfitter" text="Tell us what's wrong or what you're planning. We'll come back to you with a time or a quote." />
