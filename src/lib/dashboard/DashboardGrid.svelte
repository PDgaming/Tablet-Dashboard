<script lang="ts">
	import { dashboardConfig } from './config';
	import { getWidgetDefinition } from './registry';
	import type { WidgetSize } from './types';

	/**
	 * Size tier to grid span. Every class is a complete literal so Tailwind can
	 * see it: one column on phones, then progressively wider shares of the row.
	 */
	const sizeClasses: Record<WidgetSize, string> = {
		compact: 'col-span-1 lg:col-span-2',
		standard: 'col-span-1 sm:col-span-2 lg:col-span-3',
		wide: 'col-span-1 sm:col-span-2 md:col-span-4 lg:col-span-4',
		full: 'col-span-full'
	};
</script>

<section
	aria-label="Dashboard widgets"
	class="grid min-h-0 flex-1 auto-rows-[minmax(11rem,auto)] grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-4 lg:auto-rows-[minmax(0,1fr)] lg:grid-cols-6"
>
	{#each dashboardConfig.widgets as widget, index (widget.id)}
		{const definition = $derived(getWidgetDefinition(widget))}
		{const Widget = $derived(definition.component)}
		{const size = $derived(widget.size ?? definition.defaultSize)}
		<div
			class={`panel-surface widget-enter relative min-h-0 overflow-hidden ${sizeClasses[size]}`}
			style:--stagger={index}
		>
			<Widget config={widget} />
		</div>
	{/each}
</section>
