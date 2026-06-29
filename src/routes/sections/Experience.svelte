<script lang="ts">
	import { ExperienceCard } from '$lib/components';
	import experiences from '$lib/data/experience';
	import { m } from '$lib/paraglide/messages.js';

	const length = experiences.length;
</script>

<h1 class="mb-5 text-3xl font-semibold">{m.experience_heading()}</h1>

<div class="mx-auto flex w-fit flex-col">
	{#each experiences as experience, index}
		<ExperienceCard {experience} {index} {length} />
	{/each}
</div>
