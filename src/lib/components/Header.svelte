<script>
	import { page } from '$app/state';
	import { site, nav, services } from '#lib/site.js';
	import { photos } from '#lib/photos.js';
	import Icon from './Icon.svelte';
	import Photo from './Photo.svelte';
	const here = (/** @type {string} */ href) => page.url.pathname === href || page.url.pathname.startsWith(href + '/');
	const inServices = $derived(services.some((s) => here(s.href)));
	// the transparent bar over the full-width hero (version 2). Promote it to Home by changing the path to '/'.
	const over = $derived(page.url.pathname === '/hero-v2');
</script>

<header class={['nav', 'nav--centre', over && 'nav--over']}>
	<div class="wrap nav__bar">
		<a class="skip-link" href="#main">Skip to content</a>
		<a class="nav__logo" href="/" aria-label="{site.name}, home">
			<img class="nav__mark" src="/assets/img/qps-mark.png" alt="" width="118" height="104" />
			{#if over}
				<!-- the two wordmarks stacked, so the bar's change crossfades them -->
				<span class="nav__words">
					<img class="nav__word" src="/assets/img/qps-wordmark.png" alt="" width="400" height="70" />
					<img class="nav__word nav__word--light" src="/assets/img/qps-wordmark-light.png" alt="" width="400" height="70" />
				</span>
			{:else}
				<img class="nav__word" src="/assets/img/qps-wordmark.png" alt="" width="400" height="70" />
			{/if}
		</a>
		<nav class="nav__links" aria-label="Main">
			<div class="nav__item" data-services>
				<button class="nav__link" type="button" aria-expanded="false" aria-controls="menu-services" aria-current={inServices ? 'page' : undefined}>
					Services <svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
				</button>
				<div class="nav__menu" id="menu-services">
					<div class="wrap grid">
						{#each services as s}
							<a class="menu-card span-3" href={s.href} aria-label={s.label} aria-current={here(s.href) ? 'page' : undefined}>
								<div class="panel">
									<Photo photo={photos[/** @type {keyof typeof photos} */ (s.photo)]} sizes="320px" />
									<span class="menu-card__title" aria-hidden="true">{s.label}</span>
								</div>
								<span class="menu-card__name">{s.label}</span>
								<span class="menu-card__line t-small muted">{s.line}</span>
							</a>
						{/each}
					</div>
				</div>
			</div>
			{#each nav as item}
				<div class="nav__item">
					<a class="nav__link" href={item.href} aria-current={here(item.href) ? 'page' : undefined}>{item.label}</a>
				</div>
			{/each}
		</nav>
		<div class="nav__actions">
			<a class="btn btn--primary" href={site.phone.href} data-track="call"><Icon name="phone" size={18} />Call <span class="tel">{site.phone.display}</span></a>
		</div>
		<button class="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
			<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" /></svg>
		</button>
	</div>
</header>
