<script lang="ts">
	import { m } from '$lib/paraglide/messages.js';
</script>

<div class="flex min-h-[90vh]">
	<div class="flex w-full flex-row items-center justify-between">
		<div>
			<h1 class="text-5xl font-black">
				{m.hero_greeting_line_1()}<br />{m.hero_greeting_line_2()}
			</h1>
			<p class="mt-5 max-w-prose">{m.hero_intro_paragraph()}</p>
		</div>
	</div>
</div>
