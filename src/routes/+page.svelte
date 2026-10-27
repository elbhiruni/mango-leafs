<script lang="ts">
	import { type YOLO } from '@ultralytics/yolo';
	import { onDestroy, onMount } from 'svelte';
	import ImageDetection from '../components/ImageDetection.svelte';
	import VideoDetection from '../components/VideoDetection.svelte';
	import { loadModel } from '#lib/utils/yoloVision.ts';

	let tabs = $state([
		{ value: 'image', label: 'Image', show: true },
		{ value: 'video', label: 'Video', show: false }
	]);
	let tab = $state<'image' | 'video'>('image');

	let model = $state<YOLO | null>(null);
	let loading = $state(false);

	onMount(async () => {
		try {
			loading = true;
			model = await loadModel('/models/yolo26s.onnx');
		} finally {
			loading = false;
		}
	});

	onDestroy(() => {
		if (model) {
			model.free();
		}
	});
</script>

<div class="flex flex-col items-center">
	<div class="h-auto min-h-screen w-full max-w-160">
		<div class="prose p-2">
			<h1>Mango Leaf Disease</h1>
		</div>

		<div class="tabs tabs-border w-full">
			{#each tabs as { label, show, value } (value)}
				{#if show}
					<input
						bind:group={tab}
						class="tab"
						type="radio"
						name="tabs"
						{value}
						aria-label={label}
						disabled={loading}
					/>
					<div class="tab-content bg-base-100 py-4">
						{#if value === 'image'}
							<ImageDetection {model} {loading} />
						{:else if value === 'video'}
							<VideoDetection {model} />
						{/if}
					</div>
				{/if}
			{/each}
		</div>
	</div>
</div>
