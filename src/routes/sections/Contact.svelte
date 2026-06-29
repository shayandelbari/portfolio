<script>
	import { Socials } from '$lib/components';
	import { Button } from '$lib/components/ui/button';
	import { Resume } from '$lib/data';
	import { m } from '$lib/paraglide/messages.js';
</script>

<div class="border-border bg-secondary/50 w-full rounded-md border p-6">
	<div class="grid grid-cols-1 items-center gap-4 md:grid-cols-3">
		<h1 class="text-3xl font-semibold">{m.contact_heading()}</h1>
		<div>
			<Button size="sm" href={Resume}>{m.contact_resume_link()}</Button>
		</div>
		<div>
			<div class="mt-1 flex flex-row space-x-4">
				<Socials />
			</div>
		</div>
	</div>
</div>
