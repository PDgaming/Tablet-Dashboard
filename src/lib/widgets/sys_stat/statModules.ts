import type { StatModuleConfig, StatModuleId, SystemStatsConfig } from '../../dashboard/types';

/** A stat module resolved against a config: ready to fetch and display. */
export interface ResolvedStatModule {
	id: StatModuleId;
	/** Human-readable name shown above the reading. */
	label: string;
	/** Absolute URL the reading is fetched from. */
	url: string;
	/** Formats a raw reading for display. */
	format: (value: number) => string;
}

/** How a module's raw numeric reading is presented. */
interface StatModuleDefinition {
	label: string;
	format: (value: number) => string;
}

/** Polling interval used when a config does not set one. */
export const DEFAULT_REFRESH_INTERVAL_MS = 30_000;

function formatPercent(value: number): string {
	return `${Math.round(value)}%`;
}

/**
 * Every stat module the dashboard knows how to present, keyed by id. Adding a
 * module is one entry here (plus its id in `StatModuleId`), then listing it in
 * a widget config with the URL its reading lives at.
 */
export const statModuleRegistry: Record<StatModuleId, StatModuleDefinition> = {
	cpu: { label: 'CPU', format: formatPercent },
	mem: { label: 'Memory', format: formatPercent },
	battery: { label: 'Battery', format: formatPercent }
};

/** Resolve a widget's module configs against its `baseUrl`. */
export function resolveStatModules(config: SystemStatsConfig): ResolvedStatModule[] {
	return config.modules.map((module: StatModuleConfig) => {
		const definition = statModuleRegistry[module.id];
		return {
			id: module.id,
			label: definition.label,
			url: new URL(module.url, config.baseUrl).href,
			format: definition.format
		};
	});
}

/**
 * Fetch one module's reading. The endpoint answers `{ "value": <number> }`;
 * anything else (non-OK status, non-JSON, missing or non-numeric `value`) is
 * reported as an `Error` for the module to display.
 */
export async function fetchStatValue(url: string, signal: AbortSignal): Promise<number> {
	const response = await fetch(url, { signal });
	if (!response.ok) {
		throw new Error(`Request failed (HTTP ${response.status})`);
	}

	const body: unknown = await response.json();
	if (typeof body !== 'object' || body === null || !('value' in body)) {
		throw new Error('Unexpected response');
	}

	const { value } = body;
	if (typeof value !== 'number' || !Number.isFinite(value)) {
		throw new Error('Unexpected response');
	}
	return value;
}
