<script lang="ts">
	import DashboardGrid from '../lib/dashboard/DashboardGrid.svelte';
	import { dashboardConfig } from '../lib/dashboard/config';
</script>

<svelte:head>
	<title>{dashboardConfig.title}</title>
</svelte:head>

<main class="flex h-dvh flex-col gap-3 p-3 sm:gap-4 sm:p-5 lg:p-6">
	<DashboardGrid />
</main>
