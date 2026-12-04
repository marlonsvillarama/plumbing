<script>
	import Icon from './Icon.svelte';
	/** @type {{ href: string, icon: string, title: string, text: string, big?: boolean, class?: string }} */
	let { href, icon, title, text, big = false, class: cls = '' } = $props();
</script>

<a class="card svc {cls}" class:svc--big={big} {href}>
	<span class="svc__icon"><Icon name={icon} size={big ? 32 : 28} /></span>
	<h3>{title}</h3>
	<p>{text}</p>
	<span class="svc__more" aria-hidden="true">See {title.toLowerCase()} <span class="svc__arrow">&rarr;</span></span>
</a>
