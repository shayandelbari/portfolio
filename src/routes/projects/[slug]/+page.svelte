<script lang="ts">
	import type { PageData } from './$types';
	import { getLocale } from '$lib/paraglide/runtime';

	const locale = $derived(getLocale());

	let { data }: { data: PageData } = $props();
</script>

<h1>{data.project.name}</h1>
<div>{@html data.project.descriptions[locale] ?? data.project.descriptions['en'] ?? ''}</div>
