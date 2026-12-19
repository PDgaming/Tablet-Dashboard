import type { DashboardConfig } from './types';

export const dashboardConfig: DashboardConfig = {
	title: 'Tablet Dashboard',
	widgets: [
		{
			id: 'clock',
			type: 'clock',
			size: 'standard',
			format: '24h'
		},
		{
			id: 'service',
			type: 'iframe',
			size: 'standard',
			url: 'http://192.168.31.135/david',
			title: 'Home service'
		}
	]
};
