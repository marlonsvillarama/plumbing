<script>
	import Seo from '#lib/components/Seo.svelte';
	import PageHead from '#lib/components/PageHead.svelte';
	import ClientSlot from '#lib/components/ClientSlot.svelte';
	import { site } from '#lib/site.js';
	import { photos } from '#lib/photos.js';
	const apply = `mailto:${site.email}?subject=${encodeURIComponent('Job application')}`;
</script>

<Seo
	title="Plumbing Jobs Palmerston North | Plumbers, Drainlayers, Apprentices | QPS"
	description="Plumbing, gasfitting and drainlaying jobs and apprenticeships in Palmerston North. We're always keen to hear from good people."
	path="/careers"
/>

<PageHead
	eyebrow="Careers"
	title="Plumbing jobs and apprenticeships in Palmerston North"
	lead="We're always keen to hear from good people: qualified plumbers, gasfitters and drainlayers, and apprentices ready to learn the trade."
	photo={photos.quad}
>
	<div class="btn-row">
		<a class="btn btn--primary" href={apply}>Apply by email</a>
	</div>
	<p class="t-small muted">Send your CV and a few lines about yourself to {site.email}.</p>
</PageHead>

<section class="section section--flow ground-surface" id="roles" aria-labelledby="roles-h">
	<div class="wrap">
		<div class="grid grid--top">
			<div class="span-6 stack-4">
				<h2 id="roles-h">Current plumbing roles</h2>
				<ClientSlot ratio="16 / 9" text="current vacancies (title, qualified or apprentice, full time), or confirm 'no roles right now, always keen to hear from good people'." />
			</div>
			<div class="span-6 start-7 stack-4">
				<h2 id="offer-h">What working at QPS is like</h2>
				<ClientSlot ratio="4 / 3" text="what QPS offers: vans and tools, training, the kind of work (town, rural, commercial), hours." />
			</div>
		</div>
	</div>
</section>

<section class="section section--flow" id="apprentices" aria-labelledby="app-h">
	<div class="wrap">
		<div class="grid grid--top">
			<div class="span-6 stack-4">
				<h2 id="app-h">Plumbing apprenticeships</h2>
				<p class="lead">Starting out? Tell us about yourself. We work across plumbing, gas and drainage, so an apprentice sees every side of the trade.</p>
				<div class="btn-row"><a class="btn btn--secondary" href={apply}>Email your CV</a></div>
			</div>
			<div class="span-6 start-7">
				<ClientSlot ratio="4 / 3" text="the apprentice pathway: who trains them, which qualification, how long it takes." />
			</div>
		</div>
	</div>
</section>
