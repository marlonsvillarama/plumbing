<script>
	import Icon from './Icon.svelte';
	import ClientSlot from './ClientSlot.svelte';
	import Stars from './Stars.svelte';
	import { site } from '#lib/site.js';
</script>

<div class="trust ground-surface" role="region" aria-label="Why people trust us">
	<div class="wrap">
		<ul class="trust__list">
			<li><Icon name="check" size={20} /><span><strong>120+ years</strong> combined experience</span></li>
			<li><Icon name="check" size={20} /><span><strong>Plumbing, gas and drains</strong> in one team</span></li>
			<li><Icon name="check" size={20} /><span><strong>After-hours rates</strong> published upfront</span></li>
			<li><Stars size={20} count={1} /><a class="trust__rating" href={site.rating.url} rel="noopener" target="_blank"><strong>{site.rating.score} on Google</strong> from {site.rating.count} reviews</a></li>
			<li class="trust__slot"><ClientSlot inline text="licences and memberships (PGDB registrations, Master Plumbers if a member)." /></li>
		</ul>
	</div>
</div>
