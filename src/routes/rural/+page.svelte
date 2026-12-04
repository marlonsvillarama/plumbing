<script>
	import Seo from '#lib/components/Seo.svelte';
	import PageHead from '#lib/components/PageHead.svelte';
	import Groups from '#lib/components/Groups.svelte';
	import PhotoGrid from '#lib/components/PhotoGrid.svelte';
	import ClientSlot from '#lib/components/ClientSlot.svelte';
	import Faq from '#lib/components/Faq.svelte';
	import CtaBlock from '#lib/components/CtaBlock.svelte';
	import { photos } from '#lib/photos.js';
</script>

<Seo
	title="Rural Plumbing & Drainage Manawatū | Tanks, Pumps, Water Mains | QPS"
	description="Rural plumbing and drainage across the Manawatū: water tanks, pumps, long water mains, farm drains and remote sites the van can't reach."
	path="/rural"
/>

<PageHead
	eyebrow="Rural"
	title="Rural plumbing and drainage in the Manawatū"
	lead="Tanks, pumps, long water mains and drains for farm buildings. We travel to rural properties across the region, and take the pipe in by quad where the van can't go."
	photo={photos.ruralTrench}
/>

<section class="section section--flow ground-surface" id="services" aria-labelledby="services-h">
	<div class="wrap">
		<div class="section-head">
			<h2 id="services-h">Rural plumbing services</h2>
		</div>
		<Groups
			groups={[
				{ title: 'Water supply', items: ['Water tanks', 'Water mains across paddocks', 'Pumps and pump chambers'] },
				{ title: 'Drainage', items: ['Storm water and sewer for new farm buildings', 'Soakage pits and subsoil drainage', 'Retention tanks'] },
				{ title: 'Remote sites', items: ['Huts and back-country buildings', 'Gear in by quad where there is no road'] }
			]}
		/>
		<div style="margin-top: var(--s-7)">
			<ClientSlot inline text="Rural page copy: the rural work QPS does most, typical jobs, and how far the team travels." />
		</div>
	</div>
</section>

<section class="section section--flow" id="work" aria-labelledby="work-h">
	<div class="wrap">
		<div class="section-head">
			<h2 id="work-h">Recent rural jobs</h2>
		</div>
		<PhotoGrid items={[photos.quad, photos.pump, photos.tanks, photos.ute, photos.farmDrain, photos.houseTank]} />
	</div>
</section>

<Faq heading="Common rural plumbing questions"
	items={[
		{ q: 'Do you travel to rural properties?', a: 'Yes, across the Manawatū, including remote sites the van can’t reach.' },
		{ q: 'Can you install a water tank and pump?', a: 'Yes. We install water tanks and pumps, and lay the water mains that connect them.' },
		{ q: 'Do you lay drains for new farm buildings?', a: 'Yes: storm water and sewer lines laid along the building before the ground is closed.' }
	]}
/>

<CtaBlock heading="Plan a rural job with us" text="Tell us where the site is and what's needed. We'll come back to you with a time or a quote." />
