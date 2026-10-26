<script lang="ts">
	import { type YOLO } from '@ultralytics/yolo';

	interface Props {
		model: YOLO | undefined | null;
	}

	let { model }: Props = $props();

	let videoEl: HTMLVideoElement;
	let canvasEl: HTMLCanvasElement;
</script>

<div class="space-y-2">
	<div class="flex justify-between px-2">
		<div>{model?.device}</div>
		<input class="toggle toggle-primary" type="checkbox" />
	</div>

	<div class="flex flex-col overflow-hidden md:items-center">
		<div class="relative h-120 w-full max-w-160 overflow-hidden bg-black">
			<video
				bind:this={videoEl}
				class="absolute inset-0"
				autoplay
				playsinline
				muted
			></video>
			<canvas
				bind:this={canvasEl}
				class="pointer-events-none absolute inset-0 h-120 w-160"
			></canvas>
		</div>
		<div class="flex w-full justify-between gap-4 px-2 md:self-start">
			<!-- <span>Status: <strong>{detector.statusMessage}</strong></span> -->
			<!-- <span class="shrink-0">FPS: <strong>{fps}</strong></span> -->
		</div>
	</div>
</div>
