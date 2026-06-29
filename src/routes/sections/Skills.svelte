<script lang="ts">
	import skills from '$lib/data/skills';
	import { m } from '$lib/paraglide/messages.js';
</script>

<h1 class="mb-5 text-3xl font-semibold">{m.skills_heading()}</h1>

<div class="flex flex-wrap gap-4">
	{#each skills as skill}
		<span class="border-foreground h-auto w-auto rounded-md border px-2 py-1 font-mono select-none"
			>{skill.name}</span
		>
	{/each}
</div>
