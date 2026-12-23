import type { DashboardConfig } from './types';

export const dashboardConfig: DashboardConfig = {
	title: 'Tablet Dashboard',
	widgets: [
		{
			id: 'clock',
			type: 'clock',
			region: 'rail',
			format: '24h'
		},
		{
			id: 'system',
			type: 'sys_stat',
			region: 'rail',
			baseUrl: 'http://192.168.31.135',
			modules: [{ id: 'battery', url: '/battery-capacity' }],
			refreshIntervalMs: 3000
		},
		{
			id: 'service',
			type: 'iframe',
			region: 'main',
			url: 'http://192.168.31.135/david',
			title: 'Home service'
		}
	]
};
