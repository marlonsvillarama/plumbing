<script>
	import Seo from '#lib/components/Seo.svelte';
	import ClientSlot from '#lib/components/ClientSlot.svelte';
	import { site } from '#lib/site.js';
</script>

<Seo
	title="Privacy Policy | Quality Plumbing Solutions"
	description="How Quality Plumbing Solutions collects, uses and protects your personal information under the New Zealand Privacy Act 2020."
	path="/privacy-policy"
/>

<section class="section section--flow page-head" aria-labelledby="page-h">
	<div class="wrap"><div class="prose">
		<h1 id="page-h">Privacy policy</h1>
		<ClientSlot inline text="review this policy (a plain draft, not legal advice) and confirm the job management software named below." />
		<p>This policy explains how {site.legalName} ("we", "us") collects and uses personal information, in line with the New Zealand Privacy Act 2020.</p>

		<h2>What we collect</h2>
		<p>When you call, text, email or send our quote form, we collect what you give us: your name, phone number, email address, the job address or suburb, a description of the job, any photo you attach, and how you'd like us to contact you.</p>

		<h2>Why we collect it</h2>
		<ul>
			<li>To reply to your enquiry, quote for and book your job.</li>
			<li>To do the work, invoice you and keep job records.</li>
			<li>To meet our legal obligations, such as compliance certificates and tax records.</li>
		</ul>

		<h2>Who we share it with</h2>
		<p>We don't sell your information. We store job and customer details in our job management software (Fergus). Quote form messages are delivered to our office by email through our email provider. We share details with others only where we need to for your job (for example a council for consents) or where the law requires.</p>

		<h2>Website analytics</h2>
		<p>We use privacy-friendly analytics that count visits and taps on our phone and text links without cookies or personal information.</p>

		<h2>How long we keep it</h2>
		<p>We keep job records for as long as we need them for the work, warranties and our legal and tax obligations, then delete them.</p>

		<h2>Your rights</h2>
		<p>You can ask to see the personal information we hold about you, and ask us to correct it. Email <a href="mailto:{site.email}">{site.email}</a> or call <a class="tel" href={site.phone.href}>{site.phone.display}</a>. If you're not happy with how we handle your request, you can complain to the Office of the Privacy Commissioner at privacy.org.nz.</p>

		<h2>Contact us</h2>
		<p>{site.legalName}, {site.street}, {site.city}. <span class="tel">{site.phone.display}</span>. {site.email}.</p>
	</div></div>
</section>
