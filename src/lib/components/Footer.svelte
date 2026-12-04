<script>
	import { site } from '#lib/site.js';
	import Icon from './Icon.svelte';
	const year = 2026;
</script>

<footer class="footer closing footer--dark ground-inverse" aria-label="Contact details and site links">
	<div class="wrap">
		<div class="closing__links">
			<div class="grid">
				<div class="span-4 stack-4">
					<a class="nav__logo footer__logo" href="/" aria-label="{site.name}, home"><img class="nav__mark" src="/assets/img/qps-mark.png" alt="" width="118" height="104" loading="lazy" /><img src="/assets/img/qps-wordmark-light.png" alt="" width="400" height="70" loading="lazy" /></a>
					<address class="footer__nap">
						{site.legalName}<br />
						{site.street}, {site.city}<br />
						<a class="tel" href={site.phone.href} data-track="call">{site.phone.display}</a><br />
						<a href="mailto:{site.email}">{site.email}</a>
					</address>
				</div>
				<div class="span-2 start-6 footer__col">
					<h3>Services</h3>
					<ul>
						<li><a href="/plumbing-and-gas">Plumbing &amp; Gas</a></li>
						<li><a href="/drainage">Drainage</a></li>
						<li><a href="/emergency">Emergency</a></li>
						<li><a href="/rural">Rural</a></li>
						<li><a href="/commercial">Commercial</a></li>
					</ul>
				</div>
				<div class="span-2 footer__col">
					<h3>Company</h3>
					<ul>
						<li><a href="/about">About</a></li>
						<li><a href="/careers">Careers</a></li>
						<li><a href="/contact">Contact</a></li>
						<li><a href="/privacy-policy">Privacy policy</a></li>
					</ul>
				</div>
				<div class="span-3 footer__col">
					<h3>Hours</h3>
					<ul>
						<li>{site.hours.display}</li>
						<li>Out of hours: <a class="tel" href={site.text.href} data-track="text">text {site.text.display}</a></li>
						<li>Working across {site.area}</li>
					</ul>
				</div>
			</div>
			<div class="footer__legal">
				<span>&copy; {year} {site.legalName}</span>
				<div class="socials">
					<a href={site.socials.instagram} aria-label="Instagram" rel="noopener"><Icon name="instagram" size={18} /></a>
					<a href={site.socials.facebook} aria-label="Facebook" rel="noopener"><Icon name="facebook" size={18} /></a>
				</div>
			</div>
		</div>
	</div>
</footer>
