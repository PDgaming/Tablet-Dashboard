import type { Component } from 'svelte';
import ClockWidget from '../widgets/clock/ClockWidget.svelte';
import IframeWidget from '../widgets/iframe/IframeWidget.svelte';
import SystemStats from '../widgets/sys_stat/SystemStats.svelte';
import type { WidgetConfig, WidgetSize, WidgetType } from './types';

/** A widget implementation plus the metadata the grid needs to place it. */
export interface WidgetDefinition<T extends WidgetConfig> {
	/** Renders exactly the narrowed config for this widget type. */
	component: Component<{ config: T }>;
	/** Human-readable name, used for headings and diagnostics. */
	label: string;
	/** Size tier used when the widget config does not override it. */
	defaultSize: WidgetSize;
}

/**
 * Every widget type mapped to its definition. The mapped type makes a missing
 * implementation a compile error instead of a runtime lookup failure.
 */
export type WidgetRegistry = {
	[T in WidgetType]: WidgetDefinition<Extract<WidgetConfig, { type: T }>>;
};

export const widgetRegistry: WidgetRegistry = {
	clock: {
		component: ClockWidget,
		label: 'Clock',
		defaultSize: 'standard'
	},
	iframe: {
		component: IframeWidget,
		label: 'Embedded page',
		defaultSize: 'full'
	},
	sys_stat: {
		component: SystemStats,
		label: "System Stats",
		defaultSize: "full"
	}
};

/**
 * Resolves the definition for a widget. The registry is exhaustive by type, so
 * the assertion only recovers the type correlation TypeScript cannot follow
 * through a generic indexed lookup.
 */
export function getWidgetDefinition<T extends WidgetConfig>(widget: T): WidgetDefinition<T> {
	return widgetRegistry[widget.type] as WidgetDefinition<T>;
}
