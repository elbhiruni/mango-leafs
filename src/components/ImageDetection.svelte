<script lang="ts">
	import DISEASE, { type Disease } from '#lib/utils/disease.ts';
	import { annotate, type YOLO } from '@ultralytics/yolo';

	interface Props {
		model?: YOLO | null;
		loading?: boolean;
	}

	let { model, loading }: Props = $props();

	let canvasEl = $state<HTMLCanvasElement>();
	let files = $state<FileList>();
	let file = $derived(files?.item(0));
	let imageSrc = $derived.by(() => {
		if (file) {
			return URL.createObjectURL(file);
		}
		return '';
	});
	let disease = $state<Disease | null>(null);

	let status = $state('init');
	let isLoading = $derived(loading || status === 'loading');
	let showResult = $state(false);

	async function predict() {
		try {
			status = 'loading';

			if (canvasEl && model && file) {
				const results = await model.predict(file, {
					conf: 0.8
				});

				if (results.boxes.length > 0) {
					const filteredBoxes = results.boxes.filter((box) => {
						return DISEASE.find((val) => val.name === box.name && val.show);
					});

					results.boxes = filteredBoxes;

					disease =
						DISEASE.find((value) => value.name === results.boxes[0].name) ||
						null;

					if (disease) {
						await annotate(canvasEl, file, results);
					}
				}
			}

			status = 'success';
		} catch {
			status = 'error';
		} finally {
			showResult = true;
		}
	}

	async function updateFile(f: FileList | undefined) {
		files = f;
		disease = null;
		showResult = false;

		if (canvasEl) {
			const ctx = canvasEl.getContext('2d');
			ctx?.clearRect(0, 0, canvasEl.width, canvasEl.height);
		}
	}
</script>

<div class="space-y-2">
	<div class="flex items-center justify-between gap-2 p-4">
		<div class="flex items-center gap-2">
			<input
				bind:files={() => files, updateFile}
				class="file-input"
				type="file"
				accept="image/*"
				disabled={isLoading}
			/>
			{#if loading}
				<span class="loading inline-block loading-sm loading-spinner"></span>
			{/if}
		</div>
		{#if model && file}
			<button
				class="btn btn-primary btn-sm"
				disabled={status === 'loading'}
				onclick={predict}
			>
				{#if status === 'loading'}
					<span class="loading loading-spinner"></span>
				{/if}
				Proses
			</button>
		{/if}
	</div>

	<div class="flex flex-col items-stretch gap-4 px-4 md:flex-row xl:p-0">
		<div
			class={[
				'card basis-full bg-base-100 shadow-sm md:basis-5/12 dark:shadow-white',
				{ 'min-h-72': !file, 'md:self-start': file }
			]}
		>
			<div class="card-body">
				<div class="relative">
					<canvas
						bind:this={canvasEl}
						class={[
							'pointer-events-none absolute z-10 w-full',
							{ hidden: !file }
						]}
					></canvas>

					{#if file}
						<img class="w-full" src={imageSrc} alt={file.name} />
					{/if}
				</div>
			</div>
		</div>

		<div
			class="card basis-full bg-base-100 shadow-sm md:basis-7/12 dark:shadow-white"
		>
			<div class="card-body space-y-4">
				{#if !showResult}
					{#if !file}
						<p class="text-lg">Upload gambar terlebih dahulu.</p>
					{:else}
						<p class="text-lg">
							Silahkan proses untuk mendeteksi penyakit daun mangga.
						</p>
					{/if}
				{:else if !disease}
					<p class="text-lg">Bukan daun mangga atau belum bisa di deteksi.</p>
				{:else}
					{#if disease?.description}
						<div>
							<h2 class="text-xl font-semibold">Deskripsi :</h2>
							<p class="text-lg">{disease.description}</p>
						</div>
					{/if}

					{#if disease?.cause}
						<div>
							<h2 class="text-xl font-semibold">Penyebab :</h2>
							<!-- eslint-disable-next-line svelte/no-at-html-tags -->
							<p class="text-lg">{@html disease.cause}</p>
						</div>
					{/if}

					{#if disease?.symptom}
						<div>
							<h2 class="text-xl font-semibold">Gejala :</h2>
							<ul class="list-disc pl-4">
								{#each disease.symptom as symptom, i (i)}
									<li class="text-lg">{symptom}</li>
								{/each}
							</ul>
						</div>
					{/if}

					{#if disease?.favorableConditions}
						<div>
							<h2 class="text-xl font-semibold">Kondisi Pendukung :</h2>
							<ul class="list-disc pl-4">
								{#each disease.favorableConditions as favorableConditions, i (i)}
									<li class="text-lg">{favorableConditions}</li>
								{/each}
							</ul>
						</div>
					{/if}

					{#if disease?.transmission}
						<div>
							<h2 class="text-xl font-semibold">Cara Penyebaran :</h2>
							<ul class="list-disc pl-4">
								{#each disease.transmission as transmission, i (i)}
									<li class="text-lg">{transmission}</li>
								{/each}
							</ul>
						</div>
					{/if}

					{#if disease?.prevention}
						<div>
							<h2 class="text-xl font-semibold">Pencegahan :</h2>
							<ul class="list-disc pl-4">
								{#each disease.prevention as prevention, i (i)}
									<li class="text-lg">{prevention}</li>
								{/each}
							</ul>
						</div>
					{/if}

					{#if disease?.solutions}
						<div>
							<h2 class="text-xl font-semibold">
								{disease.category === 'healthy'
									? 'Perawatan yang Disarankan'
									: 'Penanganan'} :
							</h2>
							<ul class="list-disc pl-4">
								{#each disease.solutions as solutions, i (i)}
									<li class="text-lg">{solutions}</li>
								{/each}
							</ul>
						</div>
					{/if}
				{/if}
			</div>
		</div>
	</div>
</div>
