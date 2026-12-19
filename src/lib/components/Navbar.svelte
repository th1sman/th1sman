<script lang="ts">
	let { showContact = false }: { showContact?: boolean} = $props();	
  import { smoothScroll } from '#lib/actions/smoothScroll';
</script>

<nav class="navbar">
	<a class="brand" href="#inicio" use:smoothScroll={{ duration: 1100 }}>Jaime Quilodran</a>
	<div class="links">
		<a href="#proyectos" use:smoothScroll={{ duration: 700 }}>Proyectos</a>
		<a href="#perfil" use:smoothScroll={{ duration: 700 }}>Perfil</a>

		{#if showContact}
			<a href="#contacto">Contacto</a>
		{/if}
	</div>		
</nav>


<style>
  .navbar,
  .links {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem 1.25rem;
  }

  .navbar {
    justify-content: space-between;
  }

  .navbar a {
    display: inline-flex;
    align-items: center;
    min-height: 2.75rem;
  }

  .brand {
    font-weight: 750;
  }
</style>