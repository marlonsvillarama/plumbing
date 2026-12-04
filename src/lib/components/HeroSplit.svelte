<script>
	// Home hero, version 1: the words on the ground, the van at sunset framed on the right (kit hero--split)
	import Photo from './Photo.svelte';
	import Stars from './Stars.svelte';
	import { site } from '#lib/site.js';
	import { photos } from '#lib/photos.js';
</script>

<section class="hero hero--split hero--home" data-enter aria-labelledby="hero-h">
	<div class="wrap">
		<div class="hero-text grid hero__grid">
			<div class="hero__text span-5">
				<h1 id="hero-h">Plumbing, gas and drainage in Palmerston North</h1>
				<p class="hero__lead">For homes, farms and businesses across the Manawatū, from a team with over 120 years of combined experience.</p>
				<div class="btn-row">
					<a class="btn btn--primary" href={site.phone.href} data-track="call">Call <span class="tel">{site.phone.display}</span></a>
					<a class="btn btn--secondary" href="/contact#quote">Get a quote</a>
				</div>
				<!-- copied from the Google listing (site.rating): update by hand -->
				<a class="hero__rating" href={site.rating.url} rel="noopener" target="_blank">
					<Stars />
					<span><strong>{site.rating.score}</strong> from {site.rating.count} Google reviews</span>
				</a>
			</div>
			<div class="hero__media span-6 start-7">
				<Photo photo={photos.vanSunset} class="" eager sizes="(max-width: 1023px) 100vw, 50vw" />
			</div>
		</div>
	</div>
</section>
