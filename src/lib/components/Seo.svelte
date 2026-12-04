<script>
	import { site, canonical } from '#lib/site.js';
	/** @type {{ title: string, description: string, path: string, noindex?: boolean }} */
	let { title, description, path, noindex = false } = $props();
	const url = $derived(canonical(path));
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	{#if noindex}<meta name="robots" content="noindex" />{/if}
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:locale" content="en_NZ" />
	<meta property="og:url" content={url} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={site.base + '/share.jpg'} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={site.base + '/share.jpg'} />
</svelte:head>
