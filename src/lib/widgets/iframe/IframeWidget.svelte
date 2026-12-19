<script lang="ts">
	import type { IframeWidgetConfig } from '../../dashboard/types';

	type IframeLoadState = 'loading' | 'ready' | 'error';

	const LOAD_TIMEOUT_MS = 8000;

	let { config }: { config: IframeWidgetConfig } = $props();

	let loadState: IframeLoadState = $state('loading');
	let attempt = $state(0);
	let showFallback = $state(false);

	const frameSrc = $derived(attempt === 0 ? config.url : withReloadToken(config.url, attempt));

	function withReloadToken(url: string, token: number): string {
		const separator = url.includes('?') ? '&' : '?';
		return `${url}${separator}_dashboard_reload=${token}`;
	}

	function markReady(): void {
		loadState = 'ready';
		showFallback = false;
	}

	function markError(): void {
		loadState = 'error';
		showFallback = true;
	}

	function retry(): void {
		loadState = 'loading';
		showFallback = false;
		attempt += 1;
	}

	$effect(() => {
		// Re-run when the frame source changes so a retry gets a fresh timeout.
		void frameSrc;
		if (loadState !== 'loading') return;

		const timeout = setTimeout(() => {
			if (loadState === 'loading') {
				showFallback = true;
			}
		}, LOAD_TIMEOUT_MS);

		return () => {
			clearTimeout(timeout);
		};
	});
</script>

<article class="flex h-full min-h-[20rem] flex-col" aria-label={config.title}>
	<div class="relative min-h-0 flex-1 bg-canvas">
		<iframe
			title={config.title}
			src={frameSrc}
			loading="lazy"
			allow="fullscreen"
			referrerpolicy="no-referrer"
			class="h-full w-full border-0 bg-canvas-raised"
			onload={markReady}
			onerror={markError}
		></iframe>

		{#if showFallback}
			<div
				class="absolute inset-0 flex items-center justify-center bg-canvas/94 p-6 backdrop-blur-[2px]"
				role="status"
				aria-live="polite"
			>
				<div class="max-w-sm text-center">
					<p class="font-ui text-[10px] font-semibold tracking-[0.28em] text-ink-dim uppercase">
						{loadState === 'error' ? 'Could not load' : 'Taking a while'}
					</p>
					<p class="mt-3 font-ui text-sm leading-6 text-ink-muted">
						{loadState === 'error'
							? 'The page did not load. It may be unreachable, or it may block embedding.'
							: "The page hasn't loaded yet. It may be slow, unreachable, or blocking embedding."}
					</p>
					<p class="mt-3 font-clock text-xs break-all text-ink-dim">{config.url}</p>
					<div class="mt-5 flex items-center justify-center gap-3">
						<button
							type="button"
							onclick={retry}
							class="inline-flex min-h-11 items-center rounded-xl bg-ink px-4 font-ui text-sm font-medium text-canvas transition-[background-color,transform,opacity] duration-150 ease-out hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.96]"
						>
							Retry
						</button>
						<a
							href={config.url}
							target="_blank"
							rel="noopener noreferrer external"
							class="inline-flex min-h-11 items-center rounded-xl px-4 font-ui text-sm font-medium text-ink-muted ring-1 ring-panel-border-strong transition-[background-color,color,transform] duration-150 ease-out hover:bg-canvas-raised hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.96]"
						>
							Open in new tab
						</a>
					</div>
				</div>
			</div>
		{/if}
	</div>
</article>
