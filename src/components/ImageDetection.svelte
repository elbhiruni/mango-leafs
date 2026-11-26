<script lang="ts">
	import { annotate, type YOLO } from '@ultralytics/yolo';

	interface Props {
		model?: YOLO | null;
		loading?: boolean;
	}

	let { model, loading }: Props = $props();

	let canvasEl = $state<HTMLCanvasElement>();
	let files = $state<FileList>();
	let file = $derived(files?.item(0));
	let diseaseNames = $state<string[]>([]);
	let categories = $derived([
		{ name: 'Anthracnose', color: 'badge-primary' },
		{ name: 'Bacterial Canker', color: 'badge-warning' },
		{ name: 'Cutting Weevil', color: 'badge-accent' },
		{ name: 'Die Back', color: 'badge-neutral' },
		{ name: 'Gall Midge', color: 'badge-secondary' },
		{ name: 'Healthy', color: 'badge-success' },
		{ name: 'Powdery Mildew', color: 'badge-error' },
		{ name: 'Sooty Mould', color: 'badge-info' }
	]);

	let status = $state('init');
	let isLoading = $derived(loading || status === 'loading');

	async function predict() {
		try {
			status = 'loading';

			if (canvasEl && model && file) {
				const results = await model.predict(file);

				if (results) {
					diseaseNames = results.boxes.map((box) => box.name);
					await annotate(canvasEl, file, results);
				} else {
					diseaseNames = [];
				}
			}

			status = 'success';
		} catch {
			status = 'error';
		}
	}

	async function updateFile(f: FileList | undefined) {
		files = f;

		if (file) {
			await predict();
		}
	}
</script>

<div class="space-y-2">
	<div class="flex items-center gap-2 p-4">
		<input
			bind:files={() => files, updateFile}
			class="file-input"
			type="file"
			accept="image/*"
			disabled={isLoading}
		/>
		{#if isLoading}
			<span class="loading inline-block loading-sm loading-spinner"></span>
		{/if}
	</div>

	<canvas
		bind:this={canvasEl}
		class={['pointer-events-none mb-2 w-full max-w-160', { hidden: !file }]}
	></canvas>

	<div class="flex flex-wrap gap-2 px-2">
		{#each categories as c (c.name)}
			<div
				class={[
					'badge',
					c.color,
					{
						'badge-outline': !diseaseNames.includes(c.name)
					}
				]}
			>
				{c.name}
			</div>
		{/each}
	</div>
</div>
