/** Layout size tier for a widget in the dashboard grid. */
export type WidgetSize = 'compact' | 'standard' | 'wide' | 'full';

/**
 * Layout region for a widget. At `lg` and up, `rail` widgets stack in the
 * narrow left column and `main` widgets share the remaining width to the
 * right. Below `lg` every widget stacks full-width in config order.
 */
export type WidgetRegion = 'rail' | 'main';

/** Fields shared by every widget config. */
export interface WidgetBase {
	/** Unique, human-readable slug identifying the widget. */
	id: string;
	/** Optional size override; the grid falls back to `standard`. */
	size?: WidgetSize;
	/** Layout region; defaults to `main`. */
	region?: WidgetRegion;
}

/** A live clock showing the current time and date. */
export interface ClockWidgetConfig extends WidgetBase {
	type: 'clock';
	/** Hour format; the widget defaults to 24h. */
	format?: '12h' | '24h';
	/** BCP 47 locale used for time and date formatting. */
	locale?: string;
}

/** An embedded view of an external page. */
export interface IframeWidgetConfig extends WidgetBase {
	type: 'iframe';
	/** URL loaded inside the frame. */
	url: string;
	/** Accessible title for the frame. */
	title: string;
}

/** Identifier for a system-stat module the dashboard knows how to show. */
export type StatModuleId = 'cpu' | 'mem' | 'battery';

/** One enabled stat module in a system-stats widget. */
export interface StatModuleConfig {
	/** Which known module this entry shows; presentation comes from the module registry. */
	id: StatModuleId;
	/**
	 * Where the module's reading is fetched from. An absolute URL is used as
	 * is; a relative path resolves against the widget's `baseUrl`.
	 */
	url: string;
}

/** A display of one or more system-stat modules (cpu, memory, battery, …). */
export interface SystemStatsConfig extends WidgetBase {
	type: 'sys_stat';
	/** Origin relative module URLs resolve against, e.g. `http://192.168.31.135`. */
	baseUrl: string;
	/** Modules to show, in display order. */
	modules: StatModuleConfig[];
	/** How often readings refresh, in milliseconds. Defaults to 30 seconds. */
	refreshIntervalMs?: number;
}

/** Every widget the dashboard knows how to render, narrowed by `type`. */
export type WidgetConfig = ClockWidgetConfig | IframeWidgetConfig | SystemStatsConfig;

/** Widget type identifiers, derived from the config union. */
export type WidgetType = WidgetConfig['type'];

/** The dashboard instance configuration. */
export interface DashboardConfig {
	title: string;
	widgets: WidgetConfig[];
}
