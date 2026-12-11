<script lang="ts">
	let { linkedinUrl }: { linkedinUrl?: string } = $props();
</script>


<section id="contacto" class="section">
	<h2 id="titulo-contacto">Contacto</h2>

	{#if linkedinUrl}
		<a class="contact-link" href={linkedinUrl}>Conversemos por linkedin</a>
	{/if}
</section>

<style>
  .contact-link {
    color: var(--accent);
    text-decoration: underline;
    text-underline-offset: 0.25em;
  }
</style>