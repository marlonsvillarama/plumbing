<script>
	// A marked gap the client must fill before launch (BRIEF §10). Find them all with: grep -rn "data-client-slot" .
	/** @type {{ text: string, ratio?: string, inline?: boolean }} */
	let { text, ratio = undefined, inline = false } = $props();
</script>

<div class="slot" class:slot--inline={inline} data-client-slot style={ratio ? `aspect-ratio: ${ratio}` : undefined}>
	<p><strong>Client to supply:</strong> {text}</p>
</div>
