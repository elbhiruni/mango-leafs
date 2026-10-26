<script lang="ts">
	import { annotate, type YOLO } from '@ultralytics/yolo';

	interface Props {
		model: YOLO | undefined | null;
	}

	let { model }: Props = $props();

	let canvasEl = $state<HTMLCanvasElement>();
	let files = $state<FileList>();
	let file = $derived(files?.item(0));
	let imgSrc = $state('');

	async function predict() {
		if (canvasEl && model && file) {
			const results = await model.predict(file);

			if (results) {
				await annotate(canvasEl, file, results);
			}
		}
	}

	async function updateFile(f: FileList | undefined) {
		files = f;

		if (file) {
			const reader = new FileReader();

			reader.onload = function (e) {
				if (typeof e.target?.result === 'string') {
					imgSrc = e.target.result;
				}
			};

			reader.readAsDataURL(file);
			await predict();
		}
	}
</script>

<div class="space-y-2">
	<div class="p-4">
		<input
			bind:files={() => files, updateFile}
			class="file-input"
			type="file"
			accept="image/*"
		/>
	</div>

	<div class={['relative h-auto max-w-160', { hidden: !file }]}>
		<img src={imgSrc} alt={imgSrc} class="absolute inset-0" />
		<canvas
			bind:this={canvasEl}
			class="pointer-events-none absolute inset-0 max-w-160"
		></canvas>
	</div>
</div>
