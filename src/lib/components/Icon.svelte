<script>
	// simple line icons for service categories (BRIEF §7), one stroke weight, drawn on a 24 grid
	/** @type {{ name: string, size?: number }} */
	let { name, size = 28 } = $props();
</script>

<svg class="icon-line" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
	{#if name === 'tap'}
		<path d="M4 9h9a3 3 0 0 1 3 3v2" /><path d="M8 9V6h4v3" /><path d="M6 6h8" /><path d="M16 17.5c0 1-.7 1.8-1.5 1.8S13 18.5 13 17.5c0-1.2 1.5-2.8 1.5-2.8s1.5 1.6 1.5 2.8z" /><path d="M4 9v4h6" />
	{:else if name === 'drain'}
		<path d="M3 7h18" /><path d="M3 11h11a3 3 0 0 1 3 3v7" /><path d="M21 11v10" /><path d="M7 3v4M12 3v4M17 3v4" />
	{:else if name === 'flame'}
		<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.1 0-3.4 2.5-5.4 3.6-8.4.4 1.7 1.3 2.9 2.4 3.5.3-2.6 1.5-5 3.6-7 .3 3.4 3.4 5.8 3.4 10.2 0 4.3-2.7 7.8-6.5 7.8z" /><path d="M12 21c-1.6 0-2.7-1.1-2.7-2.6 0-1.8 1.6-2.6 2.2-4.2 1.4 1 3.2 2.3 3.2 4.2 0 1.5-1.1 2.6-2.7 2.6z" />
	{:else if name === 'alert'}
		<path d="M12 3 2.5 20h19z" /><path d="M12 9.5v4.5" /><path d="M12 17h.01" />
	{:else if name === 'farm'}
		<path d="M3 21V10l5-4 5 4v11" /><path d="M3 21h18" /><path d="M6.5 21v-5h3v5" /><path d="M15 21v-8h6v8" /><path d="M16 13V8.5a2 2 0 0 1 4 0V13" />
	{:else if name === 'building'}
		<path d="M4 21V4h10v17" /><path d="M14 9h6v12" /><path d="M2 21h20" /><path d="M7 8h1M10 8h1M7 12h1M10 12h1M7 16h1M10 16h1M17 13h1M17 17h1" />
	{:else if name === 'phone'}
		<path d="M5 3.5h3.5l1.7 4.3-2.2 1.4a11.5 11.5 0 0 0 6.8 6.8l1.4-2.2 4.3 1.7V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5z" />
	{:else if name === 'message'}
		<path d="M4 5h16v11H9l-5 4z" /><path d="M8 9.5h8M8 12.5h5" />
	{:else if name === 'clock'}
		<circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" />
	{:else if name === 'pin'}
		<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" />
	{:else if name === 'mail'}
		<rect x="3" y="5.5" width="18" height="13" rx="1.5" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
	{:else if name === 'roof'}
		<path d="M3 12 12 4l9 8" /><path d="M5 10.5V20h14v-9.5" /><path d="M9 20v-5h6v5" />
	{:else if name === 'check'}
		<path d="m5 12.5 4.5 4.5L19 7.5" />
	{:else if name === 'instagram'}
		<rect x="3.5" y="3.5" width="17" height="17" rx="4.5" /><circle cx="12" cy="12" r="4" /><path d="M17.3 6.7h.01" />
	{:else if name === 'facebook'}
		<path d="M14 21v-7.5h2.6l.4-3H14V8.7c0-.9.3-1.5 1.6-1.5H17V4.5a19 19 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4v2.1H8.3v3h2.5V21" />
	{/if}
</svg>
