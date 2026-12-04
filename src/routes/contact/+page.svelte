<script>
	import Seo from '#lib/components/Seo.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { site, serviceTypes } from '#lib/site.js';

	let { data, form } = $props();
	const v = $derived(form?.values ?? {});
	const e = $derived(form?.errors ?? {});
	const err = (/** @type {string} */ k) => /** @type {Record<string,string>} */ (e)[k];
	const val = (/** @type {string} */ k) => /** @type {Record<string,string>} */ (v)[k] ?? '';
</script>

<Seo
	title="Contact & Get a Quote | Plumber Palmerston North | Quality Plumbing Solutions"
	description="Get a quote from Quality Plumbing Solutions: call 06 354 0880, email the office or send the form. 63A Kelvin Grove Road, Palmerston North. Mon to Fri 7.30am to 5pm."
	path="/contact"
/>

<section class="section section--flow page-head page-head--tight" aria-labelledby="page-h">
	<div class="wrap">
		<div class="grid grid--top">
			<div class="span-5 stack-5">
				<p class="eyebrow-line">Contact</p>
				<h1 id="page-h">Get a quote from a Palmerston North plumber</h1>
				<p class="lead">Call us, email the office or send the form. We reply during working hours.</p>
				<ul class="contact-list">
					<li><Icon name="phone" size={22} /><span><span class="muted">Phone</span><a class="tel big-tel" href={site.phone.href} data-track="call">{site.phone.display}</a></span></li>
					<li><Icon name="clock" size={22} /><span><span class="muted">Office hours</span>{site.hours.display}</span></li>
					<li><Icon name="message" size={22} /><span><span class="muted">Emergencies out of hours</span><a class="tel" href={site.text.href} data-track="text">Text {site.text.display}</a></span></li>
					<li><Icon name="mail" size={22} /><span><span class="muted">Email</span><a href="mailto:{site.email}">{site.email}</a></span></li>
					<li><Icon name="pin" size={22} /><span><span class="muted">Address</span>{site.street}, {site.city}</span></li>
				</ul>
			</div>

			<div class="span-6 start-7 quote__panel" id="quote">
				{#if form?.sent}
					<div class="sent" data-quote-sent role="status" tabindex="-1">
						<h2>Thanks{form.name ? `, ${form.name.split(' ')[0]}` : ''}. Your quote request is in.</h2>
						<p>We reply during working hours ({site.hours.display}). If it's urgent, call <a class="tel" href={site.phone.href}>{site.phone.display}</a>, or out of hours text <a class="tel" href={site.text.href}>{site.text.display}</a>.</p>
					</div>
				{:else}
					<p class="quote__title" id="quote-title">Request a quote online</p>
					<form class="form" method="POST" aria-labelledby="quote-title" enctype="multipart/form-data" data-fix="{'{n}'} to fix before sending." novalidate>
						{#if form?.failed}
							<p class="form__fail" role="alert">Sorry, your request didn't send. Your words are still here: try again, or call us on <a class="tel" href={site.phone.href}>{site.phone.display}</a>.</p>
						{/if}
						{#if form?.spam}
							<p class="form__fail" role="alert">That was sent too quickly to check. Please press Send again.</p>
						{/if}
						<div class="field"><label for="f-name">Name</label>
							<input id="f-name" name="name" type="text" autocomplete="name" required value={val('name')} aria-invalid={err('name') ? 'true' : undefined} aria-describedby="f-name-err" />
							<p class="field__error" id="f-name-err" hidden={!err('name')}>{err('name') || 'Write the name we should ask for.'}</p></div>
						<div class="field"><label for="f-phone">Phone</label>
							<input id="f-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required value={val('phone')} aria-invalid={err('phone') ? 'true' : undefined} aria-describedby="f-phone-err" />
							<p class="field__error" id="f-phone-err" hidden={!err('phone')}>{err('phone') || 'Write a phone number we can call you on.'}</p></div>
						<div class="field"><label for="f-email">Email <span class="field__hint">(optional)</span></label>
							<input id="f-email" name="email" type="email" autocomplete="email" inputmode="email" value={val('email')} aria-invalid={err('email') ? 'true' : undefined} aria-describedby="f-email-err" />
							<p class="field__error" id="f-email-err" hidden={!err('email')}>{err('email') || 'Write an email address with an @, like name@gmail.com.'}</p></div>
						<div class="field"><label for="f-address">Address or suburb</label>
							<input id="f-address" name="address" type="text" autocomplete="street-address" required value={val('address')} aria-invalid={err('address') ? 'true' : undefined} aria-describedby="f-address-err" />
							<p class="field__error" id="f-address-err" hidden={!err('address')}>{err('address') || 'Write the address or suburb the job is in.'}</p></div>
						<div class="field field--full"><label for="f-service">Type of job</label>
							<select id="f-service" name="service" required aria-invalid={err('service') ? 'true' : undefined} aria-describedby="f-service-err">
								<option value="" selected={!val('service')}>Choose one</option>
								{#each serviceTypes as s}<option value={s} selected={val('service') === s}>{s}</option>{/each}
							</select>
							<p class="field__error" id="f-service-err" hidden={!err('service')}>{err('service') || 'Choose the kind of job.'}</p></div>
						<div class="field field--full"><label for="f-desc">What needs doing</label>
							<textarea id="f-desc" name="description" rows="4" required minlength="5" aria-invalid={err('description') ? 'true' : undefined} aria-describedby="f-desc-err">{val('description')}</textarea>
							<p class="field__error" id="f-desc-err" hidden={!err('description')}>{err('description') || 'Write a line about the job, like "leaking hot water cylinder".'}</p></div>
						<div class="field field--full"><label for="f-photo">Photo <span class="field__hint">(optional, one image up to 4 MB)</span></label>
							<input id="f-photo" name="photo" type="file" accept="image/*" aria-invalid={err('photo') ? 'true' : undefined} aria-describedby="f-photo-err" />
							<p class="field__error" id="f-photo-err" hidden={!err('photo')}>{err('photo') || 'Attach one image up to 4 MB.'}</p></div>
						<fieldset>
							<legend>How should we contact you?</legend>
							{#each ['Phone', 'Text', 'Email'] as c}
								<label class="choice"><input type="radio" name="contact" value={c} checked={(val('contact') || 'Phone') === c} />{c}</label>
							{/each}
						</fieldset>
						<div class="hp" aria-hidden="true"><label for="f-website">Leave this empty</label><input id="f-website" name="website" type="text" tabindex="-1" autocomplete="off" /></div>
						<input type="hidden" name="t" value={data.t} />
						<div class="btn-row"><button class="btn btn--primary" type="submit">Send quote request</button></div>
						<p class="form__status" data-form-status></p>
						<p class="t-small">We use your details only to reply and quote. See our <a href="/privacy-policy" style="text-decoration: underline">privacy policy</a>.</p>
					</form>
				{/if}
			</div>
		</div>
	</div>
</section>

<section class="section section--flow ground-surface" id="find-us" aria-labelledby="find-h">
	<div class="wrap">
		<div class="grid grid--top">
			<div class="span-5 stack-4">
				<h2 id="find-h">Find our plumbing office</h2>
				<address class="lead" style="font-style: normal">{site.street}<br />{site.city}<br />{site.region}</address>
				<p>{site.hours.display}.</p>
				<div class="btn-row"><a class="btn btn--secondary" href={site.map} rel="noopener">Get directions to our office</a></div>
			</div>
			<div class="span-6 start-7">
				<iframe
					class="map"
					title="Map of Kelvin Grove Road, Palmerston North, with our office pinned"
					src="https://www.openstreetmap.org/export/embed.html?bbox={site.geo.lng - 0.012}%2C{site.geo.lat - 0.007}%2C{site.geo.lng + 0.012}%2C{site.geo.lat + 0.007}&amp;layer=mapnik&amp;marker={site.geo.lat}%2C{site.geo.lng}"
					loading="lazy"
					referrerpolicy="no-referrer"
				></iframe>
			</div>
		</div>
	</div>
</section>
