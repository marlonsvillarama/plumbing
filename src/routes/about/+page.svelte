<script>
	import Seo from '#lib/components/Seo.svelte';
	import PageHead from '#lib/components/PageHead.svelte';
	import Photo from '#lib/components/Photo.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import ClientSlot from '#lib/components/ClientSlot.svelte';
	import CtaBlock from '#lib/components/CtaBlock.svelte';
	import { site } from '#lib/site.js';
	import { photos } from '#lib/photos.js';
</script>

<Seo
	title="About Quality Plumbing Solutions | Local Plumbers, Kelvin Grove Road"
	description="A local plumbing, gas and drainage team based on Kelvin Grove Road, Palmerston North, with over 120 years of combined experience. Meet the team."
	path="/about"
/>

<PageHead
	eyebrow="About us"
	title="A local plumbing team on Kelvin Grove Road"
	lead="Quality Plumbing Solutions is a plumbing, gas and drainage team in Palmerston North, with over 120 years of combined experience. Our aim is to make every customer a repeat customer."
	photo={photos.hut}
/>

<section class="section section--flow ground-surface" id="story" aria-labelledby="story-h">
	<div class="wrap">
		<div class="grid grid--top">
			<div class="span-6 stack-4">
				<h2 id="story-h">How the business started</h2>
				<ClientSlot ratio="16 / 9" text="the business story: the year founded, who started it, and how it grew." />
			</div>
			<div class="span-6 start-7 stack-4">
				<h2 id="values-h">What we stand for</h2>
				<ul class="ticks">
					<li><Icon name="check" size={16} /><span><strong>Do it right the first time.</strong> So you call us next time.</span></li>
					<li><Icon name="check" size={16} /><span><strong>Say it straight.</strong> Clear hours, clear prices, no surprises.</span></li>
					<li><Icon name="check" size={16} /><span><strong>One team.</strong> Plumbing, gas and drainage under one roof.</span></li>
					<li><Icon name="check" size={16} /><span><strong>Local.</strong> Based at {site.street}, working across the Manawatū.</span></li>
				</ul>
			</div>
		</div>
	</div>
</section>

<section class="section section--flow" id="team" aria-labelledby="team-h">
	<div class="wrap">
		<div class="section-head">
			<h2 id="team-h">Meet the plumbing team</h2>
		</div>
		<div class="quotes">
			<ClientSlot ratio="3 / 4" text="team member photo, name, role and a two-line bio." />
			<ClientSlot ratio="3 / 4" text="team member photo, name, role and a two-line bio." />
			<ClientSlot ratio="3 / 4" text="team member photo, name, role and a two-line bio." />
		</div>
	</div>
</section>

<section class="section section--flow ground-surface" id="quals" aria-labelledby="quals-h">
	<div class="wrap">
		<div class="grid grid--top">
			<div class="span-6 stack-4">
				<h2 id="quals-h">Licences and qualifications</h2>
				<ClientSlot ratio="16 / 9" text="PGDB registrations (plumbing, gasfitting, drainlaying), certifying tradespeople, and any memberships such as Master Plumbers." />
			</div>
			<figure class="span-6 start-7 stack-2">
				<div class="frame frame--photo frame--43"><Photo photo={photos.uteSign} /></div>
				<figcaption class="t-small">{photos.uteSign.caption}.</figcaption>
			</figure>
		</div>
	</div>
</section>

<CtaBlock heading="Work with a local plumber" text="From a dripping tap to a new subdivision's drains, we'd like to be the plumber you call every time." />
