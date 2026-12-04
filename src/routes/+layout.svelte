<script>
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import ActionBar from '#lib/components/ActionBar.svelte';
	import JsonLd from '#lib/components/JsonLd.svelte';
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href="/favicon.png" type="image/png" />
	<link rel="apple-touch-icon" href="/favicon.png" />
	<meta name="theme-color" content="#0b5a2c" />
</svelte:head>

<JsonLd />
<Header />
<main id="main">
	{@render children()}
</main>
<Footer />
<ActionBar />
