<script>
	import { site } from '#lib/site.js';
</script>

<!-- the phone's sticky Call / Quote bar (BRIEF §9); system.js shows it once the hero's button has scrolled away -->
<nav class="actionbar" aria-label="Quick actions">
	<a class="btn btn--secondary" href={site.phone.href} data-track="call">Call</a>
	<a class="btn btn--primary" href="/contact#quote">Get a quote</a>
</nav>
