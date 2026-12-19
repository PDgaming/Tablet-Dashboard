<script lang="ts">
	import type { ClockWidgetConfig } from '../../dashboard/types';
	import { formatClock, msUntilNextSecond } from './clock';

	let { config }: { config: ClockWidgetConfig } = $props();

	let now = $state(new Date());

	const formatted = $derived(
		formatClock(now, {
			format: config.format,
			locale: config.locale
		})
	);

	$effect(() => {
		let interval: ReturnType<typeof setInterval> | undefined;
		const timeout = setTimeout(() => {
			now = new Date();
			interval = setInterval(() => {
				now = new Date();
			}, 1000);
		}, msUntilNextSecond(new Date()));

		return () => {
			clearTimeout(timeout);
			if (interval) clearInterval(interval);
		};
	});
</script>

<article class="flex h-full flex-col justify-between p-5 sm:p-6" aria-label="Clock">
	<div class="flex items-start justify-between gap-4">
		{#if formatted.meridiem}
			<p class="font-clock text-xs tracking-[0.18em] text-ink-muted uppercase">
				{formatted.meridiem}
			</p>
		{/if}
	</div>

	<div class="py-5">
		<p
			class="font-clock text-5xl leading-none font-medium tracking-tight text-ink tabular-nums sm:text-6xl lg:text-7xl"
		>
			{formatted.time}
		</p>
	</div>

	<p class="font-ui text-sm leading-6 text-ink-muted sm:text-base">
		{formatted.date}
	</p>
</article>
