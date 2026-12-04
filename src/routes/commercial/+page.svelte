<script>
	import Seo from '#lib/components/Seo.svelte';
	import PageHead from '#lib/components/PageHead.svelte';
	import Groups from '#lib/components/Groups.svelte';
	import ClientSlot from '#lib/components/ClientSlot.svelte';
	import Faq from '#lib/components/Faq.svelte';
	import CtaBlock from '#lib/components/CtaBlock.svelte';
	import { photos } from '#lib/photos.js';
</script>

<Seo
	title="Commercial Plumbing & Drainage Palmerston North | Builders, Developers | QPS"
	description="Commercial plumbing, gasfitting and drainage in Palmerston North for builders, developers and property managers: new drains, connections, maintenance and compliance."
	path="/commercial"
/>

<PageHead
	eyebrow="Commercial"
	title="Commercial plumbing and drainage in Palmerston North"
	lead="Builders, developers and property managers get plumbing, gas and drainage from one sub-trade: new connections, fit-outs, maintenance and compliance."
	photo={photos.farmDrain}
/>

<section class="section section--flow ground-surface" id="services" aria-labelledby="services-h">
	<div class="wrap">
		<div class="section-head">
			<h2 id="services-h">Commercial plumbing services</h2>
		</div>
		<Groups
			groups={[
				{ title: 'New work', items: ['Storm water and sewer connections', 'Water mains', 'Sumps, pump chambers and retention tanks'] },
				{ title: 'Maintenance', items: ['CCTV drain inspection and blockage clearing', 'Repairs to old earthenware and concrete pipe', 'Gully traps and driveway channels'] },
				{ title: 'Compliance', items: ['Gas safety certificates', 'Rental property compliance', 'Hot water and gas appliance servicing'] }
			]}
		/>
	</div>
</section>

<section class="section section--flow" id="examples" aria-labelledby="examples-h">
	<div class="wrap">
		<div class="section-head">
			<h2 id="examples-h">Commercial plumbing projects</h2>
		</div>
		<div class="grid grid--top">
			<div class="span-6"><ClientSlot ratio="4 / 3" text="a commercial project photo with its job type and suburb." /></div>
			<div class="span-6"><ClientSlot ratio="4 / 3" text="Commercial page copy: typical clients, fit-out and maintenance work, and the named commercial contact person." /></div>
		</div>
	</div>
</section>

<Faq heading="Common commercial plumbing questions"
	items={[
		{ q: 'Can you handle plumbing, gas and drainage on one site?', a: 'Yes. All three trades are under one roof, so a builder deals with one sub-trade.' },
		{ q: 'Do you do ongoing maintenance for commercial buildings?', a: 'Yes: drain inspection and clearing, repairs, and hot water and gas servicing.' },
		{ q: 'Who is my contact for commercial work?', a: 'Call the office on 06 354 0880 and we’ll put you through to the right person.' }
	]}
/>

<CtaBlock heading="Talk to us about your commercial project" text="Send the plans or a description of the job, and we'll come back to you with a price." />
