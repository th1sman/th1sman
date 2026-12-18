<script lang="ts">
	import Hero from '#lib/components/sections/hero.svelte';
	import Projects from '#lib/components/sections/projects.svelte';
	import Profile from '#lib/components/sections/Profile.svelte';
	import Contact from '#lib/components/sections/Contact.svelte';

	const linkedinUrl = 'www.google.com'

	export const prerender = true;
	export const csr = true;

</script>

<main id="container" class="shell portfolio" tabindex="-1">
	<Hero />
    <Projects />
	<Profile />

	{#if linkedinUrl}
		<Contact {linkedinUrl} />
	{/if}

</main>

<style>
  .portfolio {
    display: grid;
    gap: clamp(2rem, 6vw, 5rem);
    padding-bottom: clamp(2rem, 6vw, 5rem);
  }
</style>
