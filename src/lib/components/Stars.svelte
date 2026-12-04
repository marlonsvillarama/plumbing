<script>
	// five filled stars for the Google rating; decorative, the score is in the text beside them
	/** @type {{ size?: number, count?: number }} */
	let { size = 16, count = 5 } = $props();
</script>

<span class="stars" aria-hidden="true">
	{#each Array(count) as _}
		<svg width={size} height={size} viewBox="0 0 24 24"><path fill="currentColor" d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" /></svg>
	{/each}
</span>
