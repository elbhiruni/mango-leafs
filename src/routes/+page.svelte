<script lang="ts">
	import { type YOLO } from '@ultralytics/yolo';
	import { onDestroy, onMount } from 'svelte';
	import ImageDetection from '../components/ImageDetection.svelte';
	import MangoLeafGallery from '../components/MangoLeafGallery.svelte';
	import { loadModel } from '#lib/utils/yoloVision.ts';

	let tabs = $state([
		{ value: 'image', label: 'Image Prediction', show: true },
		{ value: 'gallery', label: 'Gallery', show: true },
		{ value: 'video', label: 'Video', show: false }
	]);
	let tab = $state<'image' | 'video'>('image');

	let model = $state<YOLO | null>(null);
	let status = $state('init');

	async function loadModelFile() {
		try {
			status = 'loading';
			model = await loadModel('/models/yolo26s.onnx');
			status = 'success';
		} catch {
			status = 'error';
		}
	}

	onMount(() => {
		loadModelFile();
	});

	onDestroy(() => {
		if (model) {
			model.free();
		}
	});
</script>

<main class="flex flex-col items-center">
	<div class="h-auto min-h-screen w-full max-w-4xl xl:max-w-6xl">
		<div class="prose p-2">
			<h1 class="text-2xl">Mango Leaf Disease</h1>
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
						disabled={status === 'loading'}
					/>
					<div class="tab-content bg-base-100 py-4">
						{#if status === 'error'}
							<div
								role="alert"
								class="mb-2 alert alert-vertical alert-soft alert-error sm:alert-horizontal"
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									class="h-6 w-6 shrink-0 stroke-current"
									fill="none"
									viewBox="0 0 24 24"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
									/>
								</svg>
								<span> Load model error, silahkan load model ulang </span>
								<div>
									<button
										class="btn btn-primary btn-sm"
										onclick={loadModelFile}
									>
										Load Model
									</button>
								</div>
							</div>
						{/if}

						{#if value === 'image'}
							<ImageDetection {model} loading={status === 'loading'} />
						{:else if value === 'gallery'}
							<MangoLeafGallery />
						{/if}
					</div>
				{/if}
			{/each}
		</div>
	</div>
</main>
