<script>
	import { rates } from '#lib/site.js';
	import ClientSlot from './ClientSlot.svelte';
</script>

<table class="rates">
	<caption class="sr-only">After-hours and public holiday callout rates</caption>
	<thead>
		<tr><th scope="col">Callout</th><th scope="col">Rate</th></tr>
	</thead>
	<tbody>
		{#each rates as r}
			<tr>
				<th scope="row">{r.name}<span>{r.note}</span></th>
				<td class="tel">{r.value}</td>
			</tr>
		{/each}
	</tbody>
</table>
<ClientSlot inline text="confirm these rates and whether they include GST." />
