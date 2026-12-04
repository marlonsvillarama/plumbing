<!--
  A preview of Home with hero version 2 (the full-width van photo and a transparent menu), to compare with / .
  Not in the sitemap and marked noindex. To make it Home: swap HeroSplit for HeroPhoto in src/routes/+page.svelte
  and change the nav--over path in Header.svelte to '/'; then delete this page.
-->
<script>
	import Seo from '#lib/components/Seo.svelte';
	import HeroPhoto from '#lib/components/HeroPhoto.svelte';
	import HomeBody from '#lib/components/HomeBody.svelte';
</script>

<Seo
	title="Home, hero version 2 (preview) | Quality Plumbing Solutions"
	description="A preview of the Home page with a second hero design."
	path="/hero-v2"
	noindex
/>

<HeroPhoto />
<HomeBody />
