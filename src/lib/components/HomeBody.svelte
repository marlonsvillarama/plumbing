<script>
	// Home, everything under the hero: shared by / and the hero preview page /hero-v2
	import Photo from './Photo.svelte';
	import TrustStrip from './TrustStrip.svelte';
	import ServiceCard from './ServiceCard.svelte';
	import PhotoGrid from './PhotoGrid.svelte';
	import ClientSlot from './ClientSlot.svelte';
	import CtaBlock from './CtaBlock.svelte';
	import { site } from '#lib/site.js';
	import { photos } from '#lib/photos.js';
</script>

<TrustStrip />

<section class="section" id="services" aria-labelledby="services-h">
	<div class="wrap">
		<div class="section-head">
			<h2 id="services-h">Plumbing, gas and drainage under one roof</h2>
			<p>One call and one team, from a dripping tap to a new sewer connection.</p>
		</div>
		<div class="svc-grid">
			<ServiceCard big href="/plumbing-and-gas" icon="tap" title="Plumbing & Gas" text="Leaks, blocked toilets, hot water, gas heaters, bathrooms and new builds." />
			<ServiceCard big href="/drainage" icon="drain" title="Drainage" text="New storm water and sewer drains, blocked drains, tree roots and CCTV inspection." />
			<ServiceCard big href="/emergency" icon="alert" title="Emergency plumbing" text="Burst pipe or overflowing drain after hours? Text us. Rates published upfront." />
			<ServiceCard class="svc--wide" href="/rural" icon="farm" title="Rural plumbing" text="Farms, tanks, pumps, long water mains and remote sites across the Manawatū." />
			<ServiceCard class="svc--wide" href="/commercial" icon="building" title="Commercial plumbing" text="Drainage and plumbing for commercial sites, builders and developers." />
		</div>
	</div>
</section>

<section class="section ground-surface" id="why" aria-labelledby="why-h">
	<div class="wrap">
		<div class="section-head">
			<h2 id="why-h">Why people call Quality Plumbing Solutions</h2>
			<p>Our aim is simple: to make every customer a repeat customer.</p>
		</div>
		<ul class="pillars">
			<li><h3>One team for every trade</h3><p>Plumbing, gas and drainage under one roof. One call sorts the lot.</p></li>
			<li><h3>120+ years of experience</h3><p>Combined experience across homes, farms and commercial jobs.</p></li>
			<li><h3>Upfront prices and hours</h3><p>Clear office hours and after-hours rates published on this site.</p></li>
			<li><h3>A local business</h3><p>Based on Kelvin Grove Road, working across the Manawatū.</p></li>
			<li><h3>Repeat customers first</h3><p>We do the job right, so you call us next time.</p></li>
		</ul>
	</div>
</section>

<section class="section" id="work" aria-labelledby="work-h">
	<div class="wrap">
		<div class="section-head">
			<h2 id="work-h">Recent plumbing and drainage jobs</h2>
			<p>Real jobs by our team, from bathrooms in town to water mains on the farm.</p>
		</div>
		<PhotoGrid items={[photos.plumber, photos.bathroom, photos.hotWater, photos.trench, photos.roots, photos.quad]} />
	</div>
</section>

<section class="section ground-surface" id="reviews" aria-labelledby="reviews-h">
	<div class="wrap">
		<div class="section-head">
			<h2 id="reviews-h">What customers say about our plumbers</h2>
		</div>
		<!-- testimonial: quote, first name, suburb, source (BRIEF §9). Paste real Google reviews here. -->
		<div class="quotes">
			<ClientSlot ratio="4 / 3" text="a Google review: the quote, first name, suburb and source." />
			<ClientSlot ratio="4 / 3" text="a second Google review, ideally a drainage or gas job." />
			<ClientSlot ratio="4 / 3" text="a third review, ideally from a rural or landlord customer." />
		</div>
	</div>
</section>

<section class="section" id="area" aria-labelledby="area-h">
	<div class="wrap">
		<div class="grid grid--top">
			<div class="span-6 stack-4">
				<h2 id="area-h">Plumbers across Palmerston North and the Manawatū</h2>
				<p class="lead">We're based at {site.street}, Palmerston North, and travel to homes, farms and businesses across the region, including rural properties the van can't reach.</p>
				<ClientSlot inline text="the list of towns and areas served (for example Feilding, Ashhurst, Bunnythorpe, Longburn), to confirm." />
			</div>
			<div class="frame frame--photo frame--43 span-6 start-7">
				<Photo photo={photos.hut} />
			</div>
		</div>
	</div>
</section>

<CtaBlock id="contact-us" heading="Get a plumber booked in" text="Tell us what needs doing and we'll come back to you during working hours. For an emergency outside those hours, text the on-call line." />
