<script lang="ts">
	import DISEASE from '#lib/utils/disease.ts';

	function getImagePath(path: string, index: number) {
		const count = String(index + 1);
		return path.replace('#', count);
	}
</script>

<div>
	<ul class="list rounded-box bg-base-100 shadow-md">
		{#each DISEASE as value, i (i)}
			{#if value.show}
				<li class="list-row grid-cols-1">
					<div>
						<div class="mb-2 text-lg font-semibold">{value.name}</div>
						<div
							class="grid grid-cols-[repeat(auto-fit,minmax(8rem,1fr))] gap-2"
						>
							{#each { length: 8 }, num}
								<div
									class="h-32 rounded-md bg-disease"
									style={`--bg-image: url('${getImagePath(value.imagePath, num)}')`}
								></div>
							{/each}
						</div>
					</div>
				</li>
			{/if}
		{/each}
	</ul>
</div>
