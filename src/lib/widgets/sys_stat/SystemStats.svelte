<script lang="ts">
	import type { SystemStatsConfig } from '../../dashboard/types';
	import StatModule from './StatModule.svelte';
	import { DEFAULT_REFRESH_INTERVAL_MS, fetchStatValue, resolveStatModules } from './statModules';

	interface StatReading {
		value: number | null;
		error: string;
	}

	let { config }: { config: SystemStatsConfig } = $props();

	// Module definitions derive from the (static) config; only readings update.
	const resolvedModules = $derived(resolveStatModules(config));
	let readings = $state<Record<number, StatReading>>({});

	$effect(() => {
		const controller = new AbortController();
		const intervalMs: number | undefined = config.refreshIntervalMs ?? DEFAULT_REFRESH_INTERVAL_MS;

		async function loadModule(index: number): Promise<void> {
			const module = resolvedModules[index];
			if (!module) return;
			const reading = (readings[index] ??= { value: null, error: '' });
			try {
				reading.value = await fetchStatValue(module.url, controller.signal);
				reading.error = '';
			} catch (cause) {
				if (cause instanceof DOMException && cause.name === 'AbortError') return;
				reading.error = cause instanceof Error ? cause.message : 'Could not load this stat';
			}
		}

		function loadAll(): void {
			void Promise.allSettled(resolvedModules.map((_, index) => loadModule(index)));
		}

		loadAll();
		const interval = setInterval(loadAll, intervalMs);

		return () => {
			controller.abort();
			clearInterval(interval);
		};
	});
</script>

<article class="flex h-full flex-col p-5 sm:p-6" aria-label="System stats">
	{#if resolvedModules.length === 0}
		<p class="mt-4 font-ui text-sm leading-6 text-ink-muted">No stats configured.</p>
	{:else}
		<ul class="mt-5 flex flex-1 flex-col justify-around gap-5">
			{#each resolvedModules as module, index (module.id)}
				<StatModule
					label={module.label}
					value={readings[index]?.value ?? null}
					error={readings[index]?.error ?? ''}
					format={module.format}
				/>
			{/each}
		</ul>
	{/if}
</article>
