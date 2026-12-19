/** Layout size tier for a widget in the dashboard grid. */
export type WidgetSize = 'compact' | 'standard' | 'wide' | 'full';

/** Fields shared by every widget config. */
export interface WidgetBase {
	/** Unique, human-readable slug identifying the widget. */
	id: string;
	/** Optional size override; the grid falls back to `standard`. */
	size?: WidgetSize;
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

/** Every widget the dashboard knows how to render, narrowed by `type`. */
export type WidgetConfig = ClockWidgetConfig | IframeWidgetConfig;

/** Widget type identifiers, derived from the config union. */
export type WidgetType = WidgetConfig['type'];

/** The dashboard instance configuration. */
export interface DashboardConfig {
	title: string;
	widgets: WidgetConfig[];
}
