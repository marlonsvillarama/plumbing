<script>
	/** @type {{ photo: any, class?: string, sizes?: string, eager?: boolean, style?: string }} */
	let { photo, class: cls = 'frame__img', sizes = '(max-width: 639px) 100vw, 50vw', eager = false, style = undefined } = $props();
</script>

<img
	class={cls}
	src={photo.src}
	srcset={photo.small ? `${photo.small} 800w, ${photo.src} ${photo.w}w` : undefined}
	sizes={photo.small ? sizes : undefined}
	width={photo.w}
	height={photo.h}
	alt={photo.alt}
	loading={eager ? undefined : 'lazy'}
	decoding="async"
	fetchpriority={eager ? 'high' : undefined}
	{style}
	data-source="client"
/>
