<script>
	import Seo from '#lib/components/Seo.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Photo from '#lib/components/Photo.svelte';
	import RatesTable from '#lib/components/RatesTable.svelte';
	import ClientSlot from '#lib/components/ClientSlot.svelte';
	import CtaBlock from '#lib/components/CtaBlock.svelte';
	import { site } from '#lib/site.js';
	import { photos } from '#lib/photos.js';
</script>

<Seo
	title="Emergency Plumber Palmerston North | After Hours | Text 027 711 9680 | QPS"
	description="Burst pipe or overflowing drain after hours in Palmerston North? Text 027 711 9680 with your address and the problem. After-hours rates published upfront."
	path="/emergency"
/>

<!-- first thing on screen: how to get help right now (BRIEF §8) -->
<section class="section section--flow page-head" aria-labelledby="page-h">
	<div class="wrap">
		<div class="grid grid--top">
			<div class="span-6 stack-5">
				<p class="eyebrow-line">Emergency plumbing</p>
				<h1 id="page-h">Emergency plumber in Palmerston North</h1>
				<p class="lead">Burst pipe, no water, a leaking cylinder or sewage coming up? Outside office hours, text the on-call plumber.</p>
				<ul class="hero__facts">
					<li><Icon name="clock" size={16} />Office hours: {site.hours.display}</li>
				</ul>
			</div>
			<div class="span-6 start-7 sos">
				<p><strong>Out of hours: text us now</strong></p>
				<a class="sos__num" href={site.text.href} data-track="text">{site.text.display}</a>
				<p>Send your name, address and what's happening. A photo helps.</p>
				<a class="btn btn--xl" href={site.text.href} data-track="text">Text {site.text.display}</a>
				<p>In office hours, call <a class="tel" href={site.phone.href} data-track="call" style="text-decoration: underline">{site.phone.display}</a>.</p>
			</div>
		</div>
	</div>
</section>

<section class="section section--flow ground-surface" id="how" aria-labelledby="how-h">
	<div class="wrap">
		<div class="grid grid--top">
			<div class="span-6 stack-4">
				<h2 id="how-h">How emergency callouts work</h2>
				<ol class="steps">
					<li><div class="stack-2"><h3>Text {site.text.display}</h3><p>Your name, address and the problem. Add a photo if you can.</p></div></li>
					<li><div class="stack-2"><h3>The on-call plumber reads it</h3><p>A text puts the details and photos straight in front of them, so they know what to bring.</p></div></li>
					<li><div class="stack-2"><h3>A plumber calls back with a time</h3><p>We text or call you back as soon as possible.</p></div></li>
				</ol>
				<ClientSlot inline text="confirm the emergency process: text only, or calls accepted after hours too? And confirm why text (the reason above)." />
			</div>
			<div class="span-6 start-7 stack-4">
				<h2 id="rates-h">After-hours callout rates</h2>
				<p>Outside {site.hours.display}.</p>
				<RatesTable />
			</div>
		</div>
	</div>
</section>

<section class="section section--flow" id="what" aria-labelledby="what-h">
	<div class="wrap">
		<div class="grid grid--top">
			<div class="span-6 stack-4">
				<h2 id="what-h">What counts as a plumbing emergency</h2>
				<ul class="ticks">
					<li><Icon name="alert" size={16} /><span>A burst or leaking pipe you can't stop</span></li>
					<li><Icon name="alert" size={16} /><span>Sewage or waste water coming up through a drain, gully trap or toilet</span></li>
					<li><Icon name="alert" size={16} /><span>No water at all to the house</span></li>
					<li><Icon name="alert" size={16} /><span>A leaking hot water cylinder</span></li>
					<li><Icon name="alert" size={16} /><span>A smell of gas: leave the house first and call 111</span></li>
				</ul>
				<h3 style="font: 600 var(--t-lead)/1.3 var(--font-text); margin-top: var(--s-6)">What to do while you wait for the plumber</h3>
				<ul class="ticks">
					<li><Icon name="check" size={16} /><span><strong>Turn off the water at the toby.</strong> It's usually in a small box near the front boundary or footpath. Turn it clockwise.</span></li>
					<li><Icon name="check" size={16} /><span><strong>Leaking cylinder?</strong> Turn off the power to it at the switchboard, or the gas at the unit.</span></li>
					<li><Icon name="check" size={16} /><span>Move valuables away from the water and put down towels.</span></li>
				</ul>
			</div>
			<figure class="span-6 start-7 stack-2">
				<div class="frame frame--photo frame--43"><Photo photo={photos.burst} /></div>
			</figure>
		</div>
	</div>
</section>

<CtaBlock heading="Not urgent? Book it in" text="For a job that can wait for office hours, call us or ask for a quote online." />
