<script>
	import { site } from '#lib/site.js';
	import Photo from './Photo.svelte';
	/** @type {{ title: string, lead: string, photo?: any, eyebrow?: string, children?: import('svelte').Snippet }} */
	let { title, lead, photo = undefined, eyebrow = undefined, children } = $props();
</script>

<!-- an inner page's first screen: what we fix, where, and the two ways to reach us -->
<section class="section section--flow page-head" aria-labelledby="page-h">
	<div class="wrap">
		<div class="grid grid--top">
			<div class="span-6 stack-5">
				{#if eyebrow}<p class="eyebrow-line">{eyebrow}</p>{/if}
				<h1 id="page-h">{title}</h1>
				<p class="lead">{lead}</p>
				{#if children}{@render children()}{:else}
					<div class="btn-row">
						<a class="btn btn--primary" href={site.phone.href} data-track="call">Call <span class="tel">{site.phone.display}</span></a>
						<a class="btn btn--secondary" href="/contact#quote">Get a quote</a>
					</div>
				{/if}
			</div>
			{#if photo}
				<div class="frame frame--photo frame--43 span-6 start-7">
					<Photo {photo} eager />
				</div>
			{/if}
		</div>
	</div>
</section>
