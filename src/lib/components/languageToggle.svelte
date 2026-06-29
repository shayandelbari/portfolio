<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { baseLocale, getLocale, locales, setLocale } from '$lib/paraglide/runtime';

	function getNextLocale() {
		const current = getLocale();
		const currentIndex = locales.findIndex((locale) => locale === current);

		if (currentIndex === -1) {
			return baseLocale;
		}

		return locales[(currentIndex + 1) % locales.length];
	}

	function toggleLanguage() {
		setLocale(getNextLocale());
	}
</script>

<Button
	aria-label={`Switch language to ${getNextLocale().toUpperCase()}`}
	class="h-10"
	onclick={toggleLanguage}
	size="sm"
	variant="outline"
>
	{getNextLocale().toUpperCase()}
</Button>
