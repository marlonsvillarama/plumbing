<script>
	import Photo from './Photo.svelte';
	/** @type {{ items: any[] }} */
	let { items } = $props();
</script>

<!-- captioned with the job type (BRIEF §9); suburbs are the client's to add to each caption -->
<ul class="pgrid">
	{#each items as photo}
		<li>
			<figure>
				<div class="frame frame--photo pgrid__frame"><Photo {photo} sizes="(max-width: 639px) 100vw, 33vw" /></div>
				<figcaption>{photo.caption}<span class="muted">&nbsp;· suburb to confirm</span></figcaption>
			</figure>
		</li>
	{/each}
</ul>
