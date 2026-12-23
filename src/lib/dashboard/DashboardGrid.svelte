<script lang="ts">
	import { dashboardConfig } from './config';
	import { getWidgetDefinition } from './registry';
	import type { WidgetConfig } from './types';

	interface IndexedWidget {
		widget: WidgetConfig;
		index: number;
	}

	const indexedWidgets: IndexedWidget[] = dashboardConfig.widgets.map((widget, index) => ({
		widget,
		index
	}));
	const railWidgets = indexedWidgets.filter(({ widget }) => widget.region === 'rail');
	const mainWidgets = indexedWidgets.filter(({ widget }) => widget.region !== 'rail');
</script>

{#snippet panel({ widget, index }: IndexedWidget)}
	{const definition = $derived(getWidgetDefinition(widget))}
	{const Widget = $derived(definition.component)}
	<div
		class="panel-surface widget-enter relative min-h-0 flex-1 overflow-hidden"
		style:--stagger={index}
	>
		<Widget config={widget} />
	</div>
{/snippet}

<!--
	Below `lg` the rail and main columns just stack in a single column. At
	`lg` the rail becomes the narrow left column and the main region takes
	the remaining width, so e.g. clock + system stats sit on the left while
	an iframe fills the right side at full height.
-->
<section
	aria-label="Dashboard widgets"
	class={`flex min-h-0 flex-1 flex-col gap-3 sm:gap-4 lg:grid lg:gap-4 ${
		railWidgets.length > 0 ? 'lg:grid-cols-[minmax(17rem,2fr)_3fr]' : 'lg:grid-cols-1'
	}`}
>
	{#if railWidgets.length > 0}
		<div class="flex min-h-0 flex-1 flex-col gap-3 sm:gap-4 lg:flex-none">
			{#each railWidgets as entry (entry.widget.id)}
				{@render panel(entry)}
			{/each}
		</div>
	{/if}

	{#if mainWidgets.length > 0}
		<div class="flex min-h-0 flex-[2] flex-col gap-3 sm:gap-4 lg:flex-none">
			{#each mainWidgets as entry (entry.widget.id)}
				{@render panel(entry)}
			{/each}
		</div>
	{/if}
</section>
