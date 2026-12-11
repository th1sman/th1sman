<script lang="ts">
	import Hero from '#lib/components/sections/hero.svelte';
	import projects from '#lib/components/sections/projects.svelte';
	import Profile from '#lib/components/sections/Profile.svelte';
	import Contact from '#lib/components/sections/Contact.svelte';

	const linkedinUrl = 'www.google.com'


</script>

<main id="container" class="shell portfolio" tabindex="-1">
	<Hero />
    <projects />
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