<script>
	// Home hero, version 2 (preview at /hero-v2): the van photo across the full width, the words on its right over
	// a shade, under a transparent menu. The kit's hero--photo with data-box="none"; the shade is the user's call
	// (the kit lays nothing over a photograph), kept to the empty field on the right so the van stays untouched.
	import Photo from './Photo.svelte';
	import Stars from './Stars.svelte';
	import { site } from '#lib/site.js';
	import { photos } from '#lib/photos.js';
</script>

<section class="hero hero--photo hero--home2" data-enter data-calm="right" data-box="none" data-tone="dark" aria-labelledby="hero-h">
	<!-- the full width of the photo always shows; the crop is vertical only, the van held at the middle -->
	<Photo photo={photos.vanField} class="hero__bg" eager sizes="100vw" style="--ly-pos: 50% 49%; --ly-pos-phone: 30% 52%" />
	<div class="wrap">
		<div class="hero-text">
			<div class="hero__text">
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
		</div>
	</div>
</section>
