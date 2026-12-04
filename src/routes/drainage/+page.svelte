<script>
	import Seo from '#lib/components/Seo.svelte';
	import PageHead from '#lib/components/PageHead.svelte';
	import Groups from '#lib/components/Groups.svelte';
	import Photo from '#lib/components/Photo.svelte';
	import Faq from '#lib/components/Faq.svelte';
	import CtaBlock from '#lib/components/CtaBlock.svelte';
	import { drainageGroups } from '#lib/site.js';
	import { photos } from '#lib/photos.js';
</script>

<Seo
	title="Drainlayer Palmerston North | Blocked Drains, New Drains, CCTV | QPS"
	description="Blocked drain or tree roots in the pipe? Drainlaying in Palmerston North and the Manawatū: new storm water and sewer drains, repairs, CCTV inspection and tanks."
	path="/drainage"
/>

<PageHead
	eyebrow="Drainage"
	title="Drainlayers in Palmerston North"
	lead="Blocked drain, water pooling on the lawn or tree roots in the pipe? We find the problem with a CCTV camera and fix it. We lay new drains for homes and commercial sites too."
	photo={photos.trench}
/>

<section class="section section--flow ground-surface" id="services" aria-labelledby="services-h">
	<div class="wrap">
		<div class="section-head">
			<h2 id="services-h">Drainage services</h2>
			<p>Residential and commercial, in town and on rural properties.</p>
		</div>
		<Groups groups={drainageGroups} cols={2} />
	</div>
</section>

<section class="section section--flow" id="before-after" aria-labelledby="ba-h">
	<div class="wrap">
		<div class="section-head">
			<h2 id="ba-h">New drains, during and after</h2>
			<p>A new drain run across a back lawn: the trench while we work, then the lawn put back.</p>
		</div>
		<div class="grid grid--top">
			<figure class="span-6 stack-2">
				<div class="frame frame--photo frame--43"><Photo photo={photos.drainBefore} /></div>
				<figcaption class="t-small">{photos.drainBefore.caption}<span class="muted">&nbsp;· suburb to confirm</span></figcaption>
			</figure>
			<figure class="span-6 stack-2">
				<div class="frame frame--photo frame--43"><Photo photo={photos.drainAfter} /></div>
				<figcaption class="t-small">{photos.drainAfter.caption}<span class="muted">&nbsp;· suburb to confirm</span></figcaption>
			</figure>
		</div>
	</div>
</section>

<Faq heading="Common drainage questions"
	items={[
		{ q: 'Can you inspect drains without digging?', a: 'Yes. A CCTV camera goes down the pipe and shows where the blockage or damage is before we dig.' },
		{ q: 'Tree roots have blocked my drain. Can you fix it?', a: 'Yes. We clear the blockage, then repair or replace the damaged section so the roots stay out.' },
		{ q: 'Do you replace old earthenware drains?', a: 'Yes. We replace old earthenware, ceramic and steel pipe, and repair concrete pipe.' },
		{ q: 'Do you install tanks and pumps for drainage?', a: 'Yes: water tanks, retention tanks, sumps and pump chambers, with the connections they need.' },
		{ q: 'Do you do drains for new builds and commercial sites?', a: 'Yes: storm water and sewer connections, water mains, soakage pits and subsoil drainage.' }
	]}
/>

<CtaBlock heading="Get your drains sorted" text="Tell us where the water's going (or not going). We'll come back to you with a time or a quote." />
