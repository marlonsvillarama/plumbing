<script>
	import Icon from './Icon.svelte';
	/** @type {{ groups: { title: string, items: string[] }[], cols?: 2 | 3 }} */
	let { groups, cols = 3 } = $props();
</script>

<div class="groups" class:groups--2={cols === 2}>
	{#each groups as g}
		<div>
			<h3>{g.title}</h3>
			<ul class="ticks">
				{#each g.items as item}<li><Icon name="check" size={16} /><span>{item}</span></li>{/each}
			</ul>
		</div>
	{/each}
</div>
