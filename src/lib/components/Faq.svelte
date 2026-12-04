<script>
	// An accessible accordion on native <details>/<summary>: keyboard-friendly with no script (BRIEF §9)
	/** @type {{ items: { q: string, a: string }[], id?: string, heading?: string }} */
	let { items, id = 'questions', heading = 'Common plumbing questions' } = $props();
</script>

<section class="section" {id} aria-labelledby="{id}-h">
	<div class="wrap">
		<div class="grid grid--top">
			<div class="span-4 stack-4">
				<h2 id="{id}-h">{heading}</h2>
				<p>Anything else, ask us on the phone.</p>
			</div>
			<div class="qa span-6 start-7">
				{#each items as item, i}
					<details open={i === 0 ? true : undefined}>
						<summary><span>{item.q}</span><svg class="qa__chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg></summary>
						<p>{item.a}</p>
					</details>
				{/each}
			</div>
		</div>
	</div>
</section>
