<script lang="ts">
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import { projects } from '#lib/content/portfolio';
</script>

<section id="proyectos" class="section">
	<h2 id="titulo-proyectos">Proyectos seleccionados</h2>

	<div class="projects">
		{#each projects as project (project.title)}
		<ProjectCard {project} />
		{/each}		
	</div>
</section>


<style>
  .projects {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr));
    align-items: start;
    gap: 1rem;
  }
</style>