<script>
	import { site } from '#lib/site.js';
	import Icon from './Icon.svelte';
	/** @type {{ heading: string, text: string, id?: string }} */
	let { heading, text, id = 'next' } = $props();
</script>

<section class="section ground-surface" {id} aria-labelledby="{id}-h">
	<div class="wrap">
		<div class="grid grid--top">
			<div class="span-6 stack-4">
				<h2 id="{id}-h">{heading}</h2>
				<p class="lead">{text}</p>
				<div class="btn-row">
					<a class="btn btn--primary" href="/contact#quote">Get a quote</a>
					<a class="btn btn--secondary" href={site.phone.href} data-track="call">Call {site.phone.display}</a>
				</div>
			</div>
			<ul class="contact-list span-6 start-7">
				<li><Icon name="phone" size={22} /><span><span class="muted">Phone</span><a class="tel big-tel" href={site.phone.href} data-track="call">{site.phone.display}</a></span></li>
				<li><Icon name="clock" size={22} /><span><span class="muted">Hours</span>{site.hours.display}</span></li>
				<li><Icon name="message" size={22} /><span><span class="muted">Out of hours</span><a class="tel" href={site.text.href} data-track="text">Text {site.text.display}</a></span></li>
				<li><Icon name="mail" size={22} /><span><span class="muted">Email</span><a href="mailto:{site.email}">{site.email}</a></span></li>
			</ul>
		</div>
	</div>
</section>
