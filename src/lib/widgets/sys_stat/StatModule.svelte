<script lang="ts">
	interface Props {
		label: string;
		value: number | null;
		error: string;
		format: (value: number) => string;
	}

	let { label, value, error, format }: Props = $props();

	const display = $derived(value === null ? '--' : format(value));
</script>

<li class="flex flex-col gap-1">
	<p class="font-ui text-xs font-semibold tracking-[0.18em] text-ink-muted uppercase">{label}</p>
	<p
		class="font-clock text-4xl leading-none font-medium tracking-tight text-ink tabular-nums sm:text-5xl"
	>
		{display}
	</p>
	{#if error}
		<p class="font-ui text-sm leading-5 text-danger" role="status">{error}</p>
	{/if}
</li>
